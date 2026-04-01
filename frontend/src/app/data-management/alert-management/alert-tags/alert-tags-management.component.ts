import {Component, OnInit} from '@angular/core';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {TranslateService} from '@ngx-translate/core';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';
import {ModalConfirmationComponent} from '../../../shared/components/utm/util/modal-confirmation/modal-confirmation.component';
import {FALSE_POSITIVE_OBJECT} from '../../../shared/constants/alert/alert-field.constant';
import {AlertTags} from '../../../shared/types/alert/alert-tag.type';
import {calcMultipleColors} from '../../../shared/util/color-mixing';
import {AlertTagService} from '../shared/services/alert-tag.service';
import {AlertTagsCreateComponent} from './alert-tags-create/alert-tags-create.component';

@Component({
  selector: 'app-alert-tags',
  templateUrl: './alert-tags-management.component.html',
  styleUrls: ['./alert-tags-management.component.scss']
})
export class AlertTagsManagementComponent implements OnInit {
  tags: AlertTags[] = [];
  loading = true;

  constructor(private alertTagService: AlertTagService,
              private modalService: NgbModal,
              private translate: TranslateService,
              private utmToastService: UtmToastService) {
  }

  resolveTagName(tagName: string): string {
    if (tagName === FALSE_POSITIVE_OBJECT.tagName) {
      return this.translate.instant('alert.tags.falsePositive');
    }

    return tagName;
  }

  ngOnInit() {
    this.getTags();
  }

  getTags() {
    const request = {
      page: 0,
      size: 500
    };
    this.alertTagService.query(request).subscribe(cat => {
      this.tags = cat.body;
      this.loading = false;
    });
  }

  editTag(tag: any) {
    const modalRef = this.modalService.open(AlertTagsCreateComponent, {centered: true, size: 'sm'});
    modalRef.componentInstance.tag = tag;
    modalRef.componentInstance.addTag.subscribe((created) => {
      const tagName = this.resolveTagName(created && created.tagName ? created.tagName : created);
      this.utmToastService.showSuccessBottom(this.translate.instant('alert.tags.messages.renamed', {name: tagName}));
      this.getTags();
    });
  }


  addTag() {
    const modalRef = this.modalService.open(AlertTagsCreateComponent, {centered: true, size: 'sm'});
    modalRef.componentInstance.addTag.subscribe((created) => {
      const tagName = this.resolveTagName(created && created.tagName ? created.tagName : created);
      this.utmToastService.showSuccessBottom(this.translate.instant('alert.tags.messages.added', {name: tagName}));
      this.getTags();
    });
  }

  deleteTag(tag: any) {
    this.alertTagService.delete(tag.id).subscribe(() => {
      const index = this.tags.findIndex(value => value.id === tag.id);
      this.tags.splice(index, 1);
      this.utmToastService.showSuccessBottom(this.translate.instant('alert.tags.messages.deleted', {
        name: this.resolveTagName(tag.tagName)
      }));
    });
  }

  openDeleteConfirmation(tag: any) {
    const deleteModalRef = this.modalService.open(ModalConfirmationComponent, {centered: true});
    deleteModalRef.componentInstance.header = 'alert.tags.deleteConfirmTitle';
    deleteModalRef.componentInstance.message = 'alert.tags.deleteConfirmMessage';
    deleteModalRef.componentInstance.messageParams = {name: this.resolveTagName(tag.tagName)};
    deleteModalRef.componentInstance.confirmBtnText = 'alert.tags.deleteConfirmButton';
    deleteModalRef.componentInstance.confirmBtnIcon = 'icon-database-remove';
    deleteModalRef.componentInstance.confirmBtnType = 'delete';
    deleteModalRef.result.then(() => {
      this.deleteTag(tag);
    });
  }

  getMixing() {
    const colors = this.tags.map(value => value.tagColor).filter(value => value !== null);
    return calcMultipleColors(colors);
  }
}
