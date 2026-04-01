import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import * as yaml from 'js-yaml';
import {UtmToastService} from '../../../../alert/utm-toast.service';

@Component({
  selector: 'app-utm-file-upload',
  templateUrl: './utm-file-upload.component.html',
  styleUrls: ['./utm-file-upload.component.scss']
})
export class UtmFileUploadComponent implements OnInit {
  files: any[] = [];
  @Input() acceptTypes: string;
  @Input() msg: string;
  @Input() multiple = true;
  @Input() shoPreview = false;
  @Input() validateFileSize = false;
  @Input() maxFileSize = 10 * 1024;
  maxFiles = 50;
  maxFilesError = false;
  @Output() fileEmit = new EventEmitter<any[]>();
  @Output() errorEmit = new EventEmitter<any>();
  messageError: string;
  previewFiles = [];

  constructor(private toastService: UtmToastService,
              private translateService: TranslateService) {
  }

  ngOnInit() {}

  uploadFile(event) {

    if (event && event.length > this.maxFiles) {
      this.maxFilesError = true;
      return;
    } else {
      this.maxFilesError = false;
    }

    if (this.validateFileSize) {
      if (!event || event.length === 0) {
        return;
      }

      const invalidFile = Array.from(event).filter((file: any) => file.size > this.maxFileSize);
      event = Array.from(event).filter((file: any) => file.size < this.maxFileSize);
      invalidFile.forEach((file: any) =>
        this.toastService.showError('common.error', 'common.fileTooLarge', {
          fileName: file.name,
          maxSize: this.maxFileSize
        }));
    }

    this.loadFileBeforeEmit(event)
      .then(files => this.emitFile(files))
      .then(docs => {
        this.messageError = null;
        this.previewFiles = docs;
        this.fileEmit.emit(docs);
      })
      .catch(error => {
        this.messageError = error;
        this.errorEmit.emit(error);
      });
  }


  loadFileBeforeEmit(event): Promise<any[]> {
    return new Promise<any[]>((resolve) => {
      for (const element of event) {
        this.files.push(element);
      }
      resolve(this.files);
    });
  }

  deleteAttachment(index) {
    this.files.splice(index, 1);
    if (this.files.length === 0) {
      this.previewFiles = [];
    }
    this.emitFile(this.files).then((fil) => {
      this.previewFiles = fil;
      this.fileEmit.emit(fil);
    });
  }

  async emitFile(files: any[]): Promise<any[]> {
    return new Promise<any[]>((resolve, reject) => {
      let arr: any[] = [];
      let filesProcessed = 0;

      const fileArray = Array.from(files);
      for (let index = 0; index < fileArray.length; index++) {
        const reader = new FileReader();
        reader.readAsText(fileArray[index]);

        reader.onload = () => {
          try {
            let parsedData;
            if (fileArray[index].type === 'application/json' || fileArray[index].name.endsWith('.json')) {
              parsedData = JSON.parse(reader.result as string);
            } else if (fileArray[index].type === 'application/x-yaml' || fileArray[index].name.endsWith('.yml')
              || fileArray[index].name.endsWith('.yaml')) {
              parsedData = yaml.load(reader.result as string);
            } else {
              return reject(this.translateService.instant('common.unsupportedFileType', {
                fileName: fileArray[index].name
              }));
            }

            if (parsedData) {
              arr = arr.concat(parsedData);
            }

            filesProcessed++;
            if (filesProcessed === files.length) {
              resolve(arr);
            }
          } catch (error) {
            filesProcessed++;
            fileArray[index].error = this.translateService.instant('common.fileParseError', {
              fileName: fileArray[index].name,
              message: error.message
            });
          }
        };

        reader.onerror = () => {
          const errorMessage = this.translateService.instant('common.fileReadError', {
            fileName: fileArray[index].name
          });
          console.error(errorMessage);
          reject(errorMessage);
        };
      }
    });
  }

  showError(file: any) {
    file.showError = !file.showError;
  }
}
