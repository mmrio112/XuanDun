import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class ImportRuleService {

  constructor(private translateService: TranslateService) {}

  private t(key: string, params?: Record<string, any>): string {
    return this.translateService.instant(key, params);
  }

  isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  private minWordsCheck(value: string, min: number, minLengthPerWord: number): boolean {
    if (!value) { return false; }
    const words = value.trim().split(/\s+/).filter(word => word.length >= minLengthPerWord);
    return words.length >= min;

  }

  isValidRule(obj: any): { isValid: boolean; errors: Record<string, string[]> } {
    const errors: Record<string, string[]> = {};

    if (!obj || typeof obj !== 'object') {
      return { isValid: false, errors: { rule: [this.t('ruleManagement.importValidation.ruleInvalid')] } };
    }

    // dataTypes
    if (!Array.isArray(obj.dataTypes) || obj.dataTypes.length === 0) {
      if (!obj.dataTypes) {
        obj.dataTypes = null;
      }
      errors.dataTypes = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('ruleManagement.form.dataTypes')
      })];
    }

    // name
    if (typeof obj.name !== 'string' || obj.name.trim() === '') {

      if (!obj.name) {
        obj.name = null;
      }
      errors.name = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('common.name')
      })];
    } else if (!this.minWordsCheck(obj.name, 2, 3)) {
      errors.name = [this.t('ruleManagement.importValidation.minWords', {
        field: this.t('common.name'),
        requiredWords: 2,
        minLengthPerWord: 3
      })];
    }

    // adversary
    if (typeof obj.adversary !== 'string' || obj.adversary.trim() === '') {
      if (!obj.adversary) {
        obj.adversary = null;
      }
      errors.adversary = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('ruleManagement.form.adversary')
      })];
    } else if (!['origin', 'target'].includes(obj.adversary) ) {
      errors.adversary = [this.t('ruleManagement.importValidation.adversaryAllowed', {
        origin: this.t('ruleManagement.adversaryTypes.origin'),
        target: this.t('ruleManagement.adversaryTypes.target')
      })];
    }

    // confidentiality
    if (obj.confidentiality === null || obj.confidentiality === undefined || obj.confidentiality === '') {
        obj.confidentiality = null;
        errors.confidentiality = [this.t('ruleManagement.importValidation.requiredField', {
          field: this.t('ruleManagement.form.confidentiality')
        })];
    } else if (typeof obj.confidentiality !== 'number') {
      errors.confidentiality = [this.t('ruleManagement.importValidation.mustBeNumber', {
        field: this.t('ruleManagement.form.confidentiality')
      })];
    } else if (obj.confidentiality < 0 || obj.confidentiality > 3) {
      errors.confidentiality = [this.t('ruleManagement.importValidation.mustBeBetween', {
        field: this.t('ruleManagement.form.confidentiality'),
        min: 0,
        max: 3
      })];
    }

    // integrity
    if (obj.integrity === null || obj.integrity === undefined || obj.integrity === '') {
        obj.integrity = null;
        errors.integrity = [this.t('ruleManagement.importValidation.requiredField', {
          field: this.t('ruleManagement.form.integrity')
        })];
    } else if (typeof obj.integrity !== 'number') {
      errors.integrity = [this.t('ruleManagement.importValidation.mustBeNumber', {
        field: this.t('ruleManagement.form.integrity')
      })];
    } else if (obj.integrity < 0 || obj.integrity > 3) {
      errors.integrity = [this.t('ruleManagement.importValidation.mustBeBetween', {
        field: this.t('ruleManagement.form.integrity'),
        min: 0,
        max: 3
      })];
    }

    // availability
    if (obj.availability === null || obj.availability === undefined || obj.availability === '') {
        obj.availability = null;
        errors.availability = [this.t('ruleManagement.importValidation.requiredField', {
          field: this.t('ruleManagement.form.availability')
        })];
    } else if (typeof obj.availability !== 'number') {
      errors.availability = [this.t('ruleManagement.importValidation.mustBeNumber', {
        field: this.t('ruleManagement.form.availability')
      })];
    } else if (obj.availability < 0 || obj.availability > 3) {
      errors.availability = [this.t('ruleManagement.importValidation.mustBeBetween', {
        field: this.t('ruleManagement.form.availability'),
        min: 0,
        max: 3
      })];
    }

    // category
    if (typeof obj.category !== 'string' || obj.category.trim() === '') {

      if (!obj.category) {
        obj.category = null;
      }
      errors.category = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('common.category')
      })];
    } else if (!this.minWordsCheck(obj.category, 1, 3)) {
      errors.category = [this.t('ruleManagement.importValidation.minWords', {
        field: this.t('common.category'),
        requiredWords: 1,
        minLengthPerWord: 3
      })];
    }

    // technique
    if (typeof obj.technique !== 'string' || obj.technique.trim() === '') {

      if (!obj.technique) {
        obj.technique = null;
      }
      errors.technique = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('ruleManagement.form.technique')
      })];
    } else if (!this.minWordsCheck(obj.technique, 1, 3)) {
      errors.technique = [this.t('ruleManagement.importValidation.minWords', {
        field: this.t('ruleManagement.form.technique'),
        requiredWords: 1,
        minLengthPerWord: 3
      })];
    }

    // description
    if (typeof obj.description !== 'string' || obj.description.trim() === '') {
      if (!obj.description) {
        obj = {description: null, ...obj};
      }
      errors.description = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('common.description')
      })];
    } else if (!this.minWordsCheck(obj.description, 2, 3)) {
      errors.description = [this.t('ruleManagement.importValidation.minWords', {
        field: this.t('common.description'),
        requiredWords: 2,
        minLengthPerWord: 3
      })];
    }

    // definition
    if (typeof obj.definition !== 'string' || obj.definition.trim() === '') {
      if (!obj.definition) {
        obj.definition = null;
      }
      errors.definition = [this.t('ruleManagement.importValidation.requiredField', {
        field: this.t('ruleManagement.form.definition')
      })];
    } else if (!this.minWordsCheck(obj.definition, 2, 3)) {
      errors.definition = [this.t('ruleManagement.importValidation.minWords', {
        field: this.t('ruleManagement.form.definition'),
        requiredWords: 2,
        minLengthPerWord: 3
      })];
    }

    // references
    if (!Array.isArray(obj.references)) {
      if (!obj.references) {
        obj.references = null;
        errors.references = [this.t('ruleManagement.importValidation.requiredField', {
          field: this.t('common.references')
        })];
      } else {
        errors.references = [this.t('ruleManagement.importValidation.referencesArray')];
      }
    } else {
      const invalidRefs = obj.references.filter((ref: any) => typeof ref !== 'string' || !this.isValidURL(ref));
      if (invalidRefs.length > 0) {
        errors.references = [this.t('ruleManagement.importValidation.referencesValidUrls')];
      }
    }


    const allowedFields = [
      'id',
      'dataTypes',
      'impact',
      'where',
      'afterEvents',
      'correlation',
      'name',
      'adversary',
      'confidentiality',
      'integrity',
      'availability',
      'references',
      'category',
      'technique',
      'description',
      'definition',
      'systemOwner',
      'deduplicateBy',
      'groupBy'
    ];

    Object.keys(obj).filter(key => !allowedFields.includes(key)).forEach(key => {
      errors[key] = [this.t('ruleManagement.importValidation.unknownField', {field: key})];
    });


    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
}

