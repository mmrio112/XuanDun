import {localizedText} from './locale.util';

export class SDDLParser {
  aceTypes: { [key: string]: string; } = {};
  aceFlags: { [key: string]: string; } = {};
  acePermissions: { [key: string]: string; } = {};
  aceTrustee: { [key: string]: string; } = {};

  constructor() {
    this.initialize();
  }

  initialize() {
    // #region Add this.ACE_Types
    this.aceTypes.A = localizedText('Access Allowed', '允许访问');
    this.aceTypes.D = localizedText('Access Denied', '拒绝访问');
    this.aceTypes.OA = localizedText('Object Access Allowed', '对象允许访问');
    this.aceTypes.OD = localizedText('Object Access Denied', '对象拒绝访问');
    this.aceTypes.AU = localizedText('System Audit', '系统审核');
    this.aceTypes.AL = localizedText('System Alarm', '系统警报');
    this.aceTypes.OU = localizedText('Object System Audit', '对象系统审核');
    this.aceTypes.OL = localizedText('Object System Alarm', '对象系统警报');
    // #endregion
    // #region Add this.ACE_Flags
    this.aceFlags.CI = localizedText('Container Inherit', '容器继承');
    this.aceFlags.OI = localizedText('Object Inherit', '对象继承');
    this.aceFlags.NP = localizedText('No Propagate', '不传播');
    this.aceFlags.IO = localizedText('Inheritance Only', '仅继承');
    this.aceFlags.ID = localizedText('Inherited', '已继承');
    this.aceFlags.SA = localizedText('Successful Access Audit', '成功访问审核');
    this.aceFlags.FA = localizedText('Failed Access Audit', '失败访问审核');
    // #endregion
    // #region Add this.Permissions
    // #region Generic Access Rights
    this.acePermissions.GA = localizedText('Generic All', '通用全部');
    this.acePermissions.GR = localizedText('Generic Read', '通用读取');
    this.acePermissions.GW = localizedText('Generic Write', '通用写入');
    this.acePermissions.GX = localizedText('Generic Execute', '通用执行');
    // #endregion
    // #region Directory Access Rights
    this.acePermissions.RC = localizedText('Read Permissions', '读取权限');
    this.acePermissions.SD = localizedText('Delete', '删除');
    this.acePermissions.WD = localizedText('Modify Permissions', '修改权限');
    this.acePermissions.WO = localizedText('Modify Owner', '修改所有者');
    this.acePermissions.RP = localizedText('Read All Properties', '读取所有属性');
    this.acePermissions.WP = localizedText('Write All Properties', '写入所有属性');
    this.acePermissions.CC = localizedText('Create All Child Objects', '创建所有子对象');
    this.acePermissions.DC = localizedText('Delete All Child Objects', '删除所有子对象');
    this.acePermissions.LC = localizedText('List Contents', '列出内容');
    this.acePermissions.SW = localizedText('All Validated Writes', '所有已验证写入');
    this.acePermissions.LO = localizedText('List Object', '列出对象');
    this.acePermissions.DT = localizedText('Delete Subtree', '删除子树');
    this.acePermissions.CR = localizedText('All Extended Rights', '所有扩展权限');
    // #endregion
    // #region File Access Rights
    this.acePermissions.FA = localizedText('File All Access', '文件完全访问');
    this.acePermissions.FR = localizedText('File Generic Read', '文件通用读取');
    this.acePermissions.FW = localizedText('File Generic Write', '文件通用写入');
    this.acePermissions.FX = localizedText('File Generic Execute', '文件通用执行');
    // #endregion
    // #region Registry Key Access Rights
    this.acePermissions.KA = localizedText('Key All Access', '注册表键完全访问');
    this.acePermissions.KR = localizedText('Key Read', '注册表键读取');
    this.acePermissions.KW = localizedText('Key Write', '注册表键写入');
    this.acePermissions.KX = localizedText('Key Execute', '注册表键执行');
    // #endregion
    // #endregion
    // #region Add this.Trustee's
    this.aceTrustee.AO = localizedText('Account Operators', '账户操作员');
    this.aceTrustee.RU = localizedText('Alias to allow previous Windows 2000', '允许旧版 Windows 2000 的别名');
    this.aceTrustee.AN = localizedText('Anonymous Logon', '匿名登录');
    this.aceTrustee.AU = localizedText('Authenticated Users', '已身份验证的用户');
    this.aceTrustee.BA = localizedText('Built-in Administrators', '内置管理员');
    this.aceTrustee.BG = localizedText('Built-in Guests', '内置来宾');
    this.aceTrustee.BO = localizedText('Backup Operators', '备份操作员');
    this.aceTrustee.BU = localizedText('Built-in Users', '内置用户');
    this.aceTrustee.CA = localizedText('Certificate Server Administrators', '证书服务器管理员');
    this.aceTrustee.CG = localizedText('Creator Group', '创建者组');
    this.aceTrustee.CO = localizedText('Creator Owner', '创建者所有者');
    this.aceTrustee.DA = localizedText('Domain Administrators', '域管理员');
    this.aceTrustee.DC = localizedText('Domain Computers', '域计算机');
    this.aceTrustee.DD = localizedText('Domain Controllers', '域控制器');
    this.aceTrustee.DG = localizedText('Domain Guests', '域来宾');
    this.aceTrustee.DU = localizedText('Domain Users', '域用户');
    this.aceTrustee.EA = localizedText('Enterprise Administrators', '企业管理员');
    this.aceTrustee.ED = localizedText('Enterprise Domain Controllers', '企业域控制器');
    this.aceTrustee.WD = localizedText('Everyone', '所有人');
    this.aceTrustee.PA = localizedText('Group Policy Administrators', '组策略管理员');
    this.aceTrustee.IU = localizedText('Interactively logged-on user', '交互式登录用户');
    this.aceTrustee.LA = localizedText('Local Administrator', '本地管理员');
    this.aceTrustee.LG = localizedText('Local Guest', '本地来宾');
    this.aceTrustee.LS = localizedText('Local Service Account', '本地服务账户');
    this.aceTrustee.SY = localizedText('Local System', '本地系统');
    this.aceTrustee.NU = localizedText('Network Logon User', '网络登录用户');
    this.aceTrustee.NO = localizedText('Network Configuration Operators', '网络配置操作员');
    this.aceTrustee.NS = localizedText('Network Service Account', '网络服务账户');
    this.aceTrustee.PO = localizedText('Printer Operators', '打印机操作员');
    this.aceTrustee.PS = localizedText('Self', '自身');
    this.aceTrustee.PU = localizedText('Power Users', '高级用户');
    this.aceTrustee.RS = localizedText('RAS Servers group', 'RAS 服务器组');
    this.aceTrustee.RD = localizedText('Terminal Server Users', '终端服务器用户');
    this.aceTrustee.RE = localizedText('Replicator', '复制器');
    this.aceTrustee.RC = localizedText('Restricted Code', '受限代码');
    this.aceTrustee.SA = localizedText('Schema Administrators', '架构管理员');
    this.aceTrustee.SO = localizedText('Server Operators', '服务器操作员');
    this.aceTrustee.SU = localizedText('Service Logon User', '服务登录用户');
    // #endregion
  }

  friendlyTrusteeName(trustee: string) {
    if (this.aceTrustee[trustee]) {
      return this.aceTrustee[trustee];
    } else {
      return '';
    }
  }

  doParse(subSDDL: string, separator: string, separator2: string) {
    let retval = '';
    const type = subSDDL.charAt(0);

    if (type === 'O') {
      const owner = subSDDL.substr(2);
      return localizedText('Owner: ', '所有者：') + this.friendlyTrusteeName(owner) + separator;
    } else if (type === 'G') {
      const group = subSDDL.substr(2);
      return localizedText('Group: ', '组：') + this.friendlyTrusteeName(group) + separator;
    } else if ((type === 'D') || (type === 'S')) {
      if (type === 'D') {
        retval += 'DACL' + separator;
      } else {
        retval += 'SACL' + separator;
      }

      const sections: string[] = subSDDL.split('(');
      for (let count = 1; count < sections.length; count++) {
        retval += localizedText(
          '# ' + count.toString() + ' of ' + (sections.length - 1).toString(),
          '第 ' + count.toString() + ' / ' + (sections.length - 1).toString() + ' 条'
        ) + separator;
        const parts: string[] = sections[count].replace(')', '').split(';');
        retval += '';
        if (this.aceFlags[parts[0]]) {
          retval += separator2 + localizedText('Type: ', '类型：') + this.aceTypes[parts[0]] + separator;
        }
        if (this.aceFlags[parts[1]]) {
          retval += separator2 + localizedText('Inheritance: ', '继承：') + this.aceFlags[parts[1]] + separator;
        }
        for (let count2 = 0; count2 < parts[2].length; count2 += 2) {
          const perm = parts[2].substring(count2, 2);
          if (this.acePermissions[perm]) {
            if (count2 === 0) {
              retval += separator2 + localizedText('Permissions: ', '权限：') + this.acePermissions[perm];
            } else {
              retval += '|' + this.acePermissions[perm];
            }
          }
        }
        retval += separator;
        retval += separator2 + localizedText('Trustee: ', '委托者：') + this.friendlyTrusteeName(parts[5]) + separator;
      }
    }
    return retval;
  }

  parse(SDDL: string, separator: string = '<br>', separator2: string = '&nbsp;&nbsp;&nbsp;&nbsp;') {
    let retval = '';
    if (this.aceTypes === {}) {
      this.initialize();
    }
    let startindex = 0;
    let nextindex = 0;
    let first = 0;
    let section = '';
    while (true) {
      first = SDDL.indexOf(':', nextindex) - 1;
      startindex = nextindex;
      if (first < 0) {
        break;
      }
      if (first !== 0) {
        section = SDDL.substring(startindex - 2, first - startindex + 2);
        retval += this.doParse(section, separator, separator2);
      }
      nextindex = first + 2;
    }
    section = SDDL.substring(startindex - 2);
    retval += this.doParse(section, separator, separator2);
    return retval;
  }

}
