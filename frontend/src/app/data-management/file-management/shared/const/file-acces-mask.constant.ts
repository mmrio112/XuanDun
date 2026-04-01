import {AccessMaskEnum} from '../enum/access-mask.enum';
import {FileAccessMaskCodeType} from '../types/file-access-mask-code.type';
import {localizedText} from '../../../../shared/util/locale.util';

export function createAccessMaskCodes(): FileAccessMaskCodeType[] {
  return [
    {
      access: localizedText('ReadData (or ListDirectory)', '读取数据（或列出目录）'),
      hex: AccessMaskEnum.READ_DATA,
      description: localizedText(
        'ReadData - For a file object, the right to read the corresponding file data. For a directory object, the right to read the corresponding directory data.\nListDirectory - For a directory, the right to list the contents of the directory.',
        '读取数据 - 对文件对象，允许读取对应的文件数据。对目录对象，允许读取对应的目录数据。\n列出目录 - 对目录，允许列出目录内容。'
      )
    },
    {
      access: localizedText('WriteData (or AddFile)', '写入数据（或添加文件）'),
      hex: AccessMaskEnum.WRITE_DATA,
      description: localizedText(
        'WriteData - For a file object, the right to write data to the file. For a directory object, the right to create a file in the directory (FILE_ADD_FILE).\nAddFile - For a directory, the right to create a file in the directory.',
        '写入数据 - 对文件对象，允许向文件写入数据。对目录对象，允许在目录中创建文件（FILE_ADD_FILE）。\n添加文件 - 对目录，允许在目录中创建文件。'
      )
    },
    {
      access: localizedText('AppendData (or AddSubdirectory or CreatePipeInstance)', '追加数据（或添加子目录/创建管道实例）'),
      hex: AccessMaskEnum.APPEND_DATA,
      description: localizedText(
        'AppendData - For a file object, the right to append data to the file. (For local files, write operations will not overwrite existing data if this flag is specified without FILE_WRITE_DATA.) For a directory object, the right to create a subdirectory (FILE_ADD_SUBDIRECTORY).\nAddSubdirectory - For a directory, the right to create a subdirectory.\nCreatePipeInstance - For a named pipe, the right to create a pipe.',
        '追加数据 - 对文件对象，允许向文件追加数据。（对于本地文件，如果未指定 FILE_WRITE_DATA，则写入不会覆盖现有数据。）对目录对象，允许创建子目录（FILE_ADD_SUBDIRECTORY）。\n添加子目录 - 对目录，允许创建子目录。\n创建管道实例 - 对命名管道，允许创建管道。'
      )
    },
    {
      access: localizedText('ReadEA(For registry objects, this is Enumerate sub-keys.)', '读取扩展属性（注册表对象：枚举子键）'),
      hex: AccessMaskEnum.READ_EA,
      description: localizedText('The right to read extended file attributes.', '允许读取扩展文件属性。')
    },
    {
      access: localizedText('WriteEA', '写入扩展属性'),
      hex: AccessMaskEnum.WRITE_EA,
      description: localizedText('The right to write extended file attributes.', '允许写入扩展文件属性。')
    },
    {
      access: localizedText('Execute/Traverse', '执行/遍历'),
      hex: AccessMaskEnum.EXECUTE_TRAVERSE,
      description: localizedText(
        'Execute - For a native code file, the right to execute the file. This access right given to scripts may cause the script to be executable, depending on the script interpreter.\nTraverse - For a directory, the right to traverse the directory. By default, users are assigned the BYPASS_TRAVERSE_CHECKING privilege, which ignores the FILE_TRAVERSE access right. See the remarks in File Security and Access Rights for more information.',
        '执行 - 对本机代码文件，允许执行该文件。此访问权限授予脚本时，可能会使脚本可执行，具体取决于脚本解释器。\n遍历 - 对目录，允许遍历目录。默认情况下，用户拥有 BYPASS_TRAVERSE_CHECKING 特权，会忽略 FILE_TRAVERSE 访问权限。有关详细信息，请参阅 File Security and Access Rights。'
      )
    },
    {
      access: localizedText('Delete child', '删除子项'),
      hex: AccessMaskEnum.DELETE_CHILD,
      description: localizedText(
        'For a directory, the right to delete a directory and all the files it contains, including read-only files.',
        '对目录，允许删除目录及其包含的所有文件，包括只读文件。'
      )
    },
    {
      access: localizedText('Read attributes', '读取属性'),
      hex: AccessMaskEnum.READ_ATTRIBUTES,
      description: localizedText('The right to read file attributes.', '允许读取文件属性。')
    },
    {
      access: localizedText('Write attributes', '写入属性'),
      hex: AccessMaskEnum.WRITE_ATTRIBUTES,
      description: localizedText('The right to write file attributes.', '允许写入文件属性。')
    },
    {
      access: localizedText('Delete', '删除'),
      hex: AccessMaskEnum.DELETE,
      description: localizedText('The right to delete the object.', '允许删除对象。')
    },
    {
      access: localizedText('Read control', '读取控制'),
      hex: AccessMaskEnum.READ_CONTROL,
      description: localizedText(
        'The right to read the information in the object\'s security descriptor, not including the information in the system access control list (SACL).',
        '允许读取对象安全描述符中的信息，但不包括系统访问控制列表（SACL）中的信息。'
      )
    },
    {
      access: localizedText('Write DAC', '写入 DAC'),
      hex: AccessMaskEnum.WRITE_AC,
      description: localizedText(
        'The right to modify the discretionary access control list (DACL) in the object\'s security descriptor.',
        '允许修改对象安全描述符中的自主访问控制列表（DACL）。'
      )
    },
    {
      access: localizedText('Write OWNER', '写入所有者'),
      hex: AccessMaskEnum.WRITE_OWNER,
      description: localizedText('The right to change the owner in the object\'s security descriptor', '允许更改对象安全描述符中的所有者。')
    },
    {
      access: localizedText('Synchronize', '同步'),
      hex: AccessMaskEnum.SYNCHRONIZE,
      description: localizedText(
        'The right to use the object for synchronization. This enables a thread to wait until the object is in the signaled state. Some object type do not support this access right.',
        '允许对象用于同步。这使线程可以一直等待到对象进入已发出信号状态。某些对象类型不支持此访问权限。'
      )
    },
    {
      access: localizedText('Access SYS_SEC', '访问系统安全'),
      hex: AccessMaskEnum.ACCESS_SYS_SEC,
      description: localizedText(
        'The ACCESS_SYS_SEC access right controls the ability to get or set the SACL in an object\'s security descriptor.',
        '控制获取或设置对象安全描述符中 SACL 的能力。'
      )
    }
  ];
}
