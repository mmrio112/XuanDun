export class ActiveDirectoryTreeType {
  name: string;
  displayName?: string;
  id?: string;
  type?: string;
  isAdmin?: boolean;
  objectSid?: string;
  parentId?: string;
  indexPattern?: string;
  children?: ActiveDirectoryTreeType[];
}
