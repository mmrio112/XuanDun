import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {AppVersionInfo} from '../../types/updates/updates.type';

export const EnterpriseFeatures = [
  'AUTH_WITH_PROVIDERS_MODULE',
];


export enum VersionType {
  COMMUNITY = 'COMMUNITY',
  ENTERPRISE = 'ENTERPRISE',
}

@Injectable({
  providedIn: 'root'
})
export class VersionInfoService {

 private versionTypeBehavior = new BehaviorSubject<VersionType>(VersionType.COMMUNITY);
 private versionInfoBehavior = new BehaviorSubject<AppVersionInfo>({} as AppVersionInfo);
 versionType$ = this.versionTypeBehavior.asObservable();
 appVersionInfo$ = this.versionInfoBehavior.asObservable();

 constructor() {}

 changeVersionType(versionType: VersionType) {
   this.versionTypeBehavior.next(versionType);
 }

 changeAppVersionInfo(versionInfo: AppVersionInfo) {
   this.versionInfoBehavior.next(versionInfo);
 }

 appVersionInfo(): AppVersionInfo {
   return this.versionInfoBehavior.getValue();
 }

  versionType(): VersionType {
    return this.versionTypeBehavior.getValue();
  }


}
