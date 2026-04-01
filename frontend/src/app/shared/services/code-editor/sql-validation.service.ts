import { Injectable } from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

interface ValidationRule {
  test: boolean;
  key: string;
  params?: Record<string, any>;
}

@Injectable({ providedIn: 'root' })
export class SqlValidationService {
  constructor(private translateService: TranslateService) {
  }

  public validateSqlQuery(sqlQuery: string): string | null {
    const query = sqlQuery ? sqlQuery.trim() : '';

    const trimmed = query.replace(/;+\s*$/, '');
    const upper = trimmed.toUpperCase();

    const rules: ValidationRule[] = [
      { test: !query, key: 'codeEditor.validation.emptyQuery' },
      { test: !/^\s*SELECT\b/i.test(trimmed), key: 'codeEditor.validation.mustStartWithSelect' },
      { test: !/^\s*SELECT\s+.+\s+FROM\s+.+/is.test(trimmed), key: 'codeEditor.validation.minimumStructure' },
      {
        test: new RegExp(
          '\\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|MERGE|GRANT|REVOKE|EXEC|EXECUTE|COMMIT|ROLLBACK|INTO)\\b',
          'i'
        ).test(upper),
        key: 'codeEditor.validation.forbiddenKeywords'
      },
      { test: /(--.*?$|\/\*.*?\*\/)/gm.test(trimmed), key: 'codeEditor.validation.commentsNotAllowed' },
      { test: trimmed.includes(';'), key: 'codeEditor.validation.internalSemicolonsNotAllowed' },
      { test: !this.balancedQuotes(trimmed), key: 'codeEditor.validation.quotesNotBalanced' },
      { test: !this.balancedParentheses(trimmed), key: 'codeEditor.validation.parenthesesNotBalanced' },
      { test: this.hasMisplacedCommas(trimmed), key: 'codeEditor.validation.misplacedCommas' },
      { test: this.hasSubqueryWithoutAlias(trimmed), key: 'codeEditor.validation.subqueryAliasRequired' },
    ];

    for (const rule of rules) {
      if (rule.test) {
        return this.translateService.instant(rule.key, rule.params);
      }
    }

    const allowedFunctions = new Set(['COUNT', 'AVG', 'MIN', 'MAX', 'SUM']);
    const functions = this.extractFunctions(upper);
    for (const func of functions) {
      if (!allowedFunctions.has(func)) {
        return this.translateService.instant('codeEditor.validation.unsupportedFunction', {function: func});
      }
    }
    return null;
  }

  private balancedParentheses(query: string): boolean {
    let count = 0;
    for (const c of query) {
      if (c === '(') {
        count++;
      } else if (c === ')') {
        count--;
      }
      if (count < 0) {
        return false;
      }
    }
    return count === 0;
  }

  private balancedQuotes(query: string): boolean {
    let sq = 0;
    let dq = 0;
    let escaped = false;
    for (const c of query) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === '\'') {
        sq++;
      } else {
        if (c === '"') { dq++; }
      }
    }
    return (sq % 2 === 0) && (dq % 2 === 0);
  }

  private hasMisplacedCommas(query: string): boolean {
    const upperQuery = query.toUpperCase();

    if (upperQuery.startsWith('SELECT ,') || upperQuery.includes(',,')) {
      return true;
    }

    if (/,\s*FROM/i.test(upperQuery)) {
      return true;
    }

    const selectPart = query
      .replace(/^SELECT\s+/i, '')
      .replace(/\s+FROM.*$/i, '')
      .trim();

    if (selectPart.startsWith(',') || selectPart.endsWith(',')) {
      return true;
    }

    const fields = selectPart.split(',');
    for (const f of fields) {
      if (f.trim() === '') {
        return true;
      }
    }

    return false;
  }

  private hasSubqueryWithoutAlias(query: string): boolean {
    const subqueryRegex = /FROM\s*\([^)]*\)/i;
    if (!subqueryRegex.test(query)) {
      return false;
    }
    const aliasRegex = /FROM\s*\([^)]*\)\s+(AS\s+\w+|\w+)/i;
    return !aliasRegex.test(query);
  }

  private extractFunctions(upperQuery: string): string[] {
    const funcPattern = /\b(COUNT|AVG|MIN|MAX|SUM)\s*\(/g;
    const funcs: string[] = [];

    let match: RegExpExecArray | null = funcPattern.exec(upperQuery);
    while (match !== null) {
      funcs.push(match[1]);
      match = funcPattern.exec(upperQuery);
    }

    return funcs;
  }
}
