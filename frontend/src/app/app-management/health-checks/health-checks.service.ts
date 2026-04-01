import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {Observable} from 'rxjs';
import {SERVER_API_URL} from '../../app.constants';


@Injectable({providedIn: 'root'})
export class UtmHealthService {
  separator: string;

  constructor(private http: HttpClient,
              private translateService: TranslateService) {
    this.separator = '.';
  }

  checkHealth(): Observable<any> {
    return this.http.get(SERVER_API_URL + 'management/health');
  }

  transformHealthData(data): any {
    const response = [];
    this.flattenHealthData(response, null, data);
    return response;
  }

  getBaseName(name): string {
    if (!name) {
      return '';
    }

    return this.translateHealthSegment(name.split('.')[0]);
  }

  getSubSystemName(name): string {
    if (!name) {
      return '';
    }

    const split = name.split('.');
    split.splice(0, 1);
    const remainder = split
      .filter(value => value)
      .map(value => this.translateHealthSegment(value))
      .join(' - ');
    return remainder ? ' - ' + remainder : '';
  }

  getStatusLabel(status?: string): string {
    if (!status) {
      return '';
    }

    switch (status.toUpperCase()) {
      case 'UP':
        return this.translateService.instant('common.statusOk');
      case 'DOWN':
        return this.translateService.instant('common.down');
      case 'UNKNOWN':
        return this.translateService.instant('common.unknown');
      default:
        return this.translateWithFallback(`appManagement.healthChecks.status.${status.toUpperCase()}`, status);
    }
  }

  getDetailLabel(name?: string): string {
    if (!name) {
      return '';
    }

    const normalized = name === 'hello' ? 'ping' : name;
    return this.translateWithFallback(`appManagement.healthChecks.detailKeys.${normalized}`, normalized);
  }

  /* private methods */
  private addHealthObject(result, isLeaf, healthObject, name): any {
    const healthData: any = {
      name
    };

    const details = {};
    let hasDetails = false;

    for (const key in healthObject) {
      if (healthObject.hasOwnProperty(key)) {
        const value = healthObject[key];
        if (key === 'status' || key === 'error') {
          healthData[key] = value;
        } else {
          if (!this.isHealthObject(value)) {
            details[key] = value;
            hasDetails = true;
          }
        }
      }
    }

    // Add the details
    if (hasDetails) {
      healthData.details = details;
    }

    // Only add nodes if they provide additional information
    if (isLeaf || hasDetails || healthData.error) {
      result.push(healthData);
    }
    return healthData;
  }

  private flattenHealthData(result, path, data): any {
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        const value = data[key];
        if (this.isHealthObject(value)) {
          if (this.hasSubSystem(value)) {
            this.addHealthObject(result, false, value, this.getModuleName(path, key));
            this.flattenHealthData(result, this.getModuleName(path, key), value);
          } else {
            this.addHealthObject(result, true, value, this.getModuleName(path, key));
          }
        }
      }
    }
    return result;
  }

  private getModuleName(path, name): string {
    let result;
    if (path && name) {
      result = path + this.separator + name;
    } else if (path) {
      result = path;
    } else if (name) {
      result = name;
    } else {
      result = '';
    }
    return result;
  }

  private hasSubSystem(healthObject): boolean {
    let result = false;

    for (const key in healthObject) {
      if (healthObject.hasOwnProperty(key)) {
        const value = healthObject[key];
        if (value && value.status) {
          result = true;
        }
      }
    }
    return result;
  }

  private isHealthObject(healthObject): boolean {
    let result = false;

    for (const key in healthObject) {
      if (healthObject.hasOwnProperty(key)) {
        if (key === 'status') {
          result = true;
        }
      }
    }
    return result;
  }

  private translateHealthSegment(segment: string): string {
    if (!segment) {
      return '';
    }

    if (segment.includes('diskSpace')) {
      return this.translateService.instant('common.diskSpace');
    }

    if (segment.includes('db')) {
      return this.translateService.instant('common.database');
    }

    if (segment.includes('elasticsearch')) {
      return this.translateService.instant('common.dataEngine');
    }

    return this.translateWithFallback(`appManagement.healthChecks.subSystems.${segment}`, segment);
  }

  private translateWithFallback(key: string, fallback: string): string {
    const translated = this.translateService.instant(key);
    return translated && translated !== key ? translated : fallback;
  }
}
