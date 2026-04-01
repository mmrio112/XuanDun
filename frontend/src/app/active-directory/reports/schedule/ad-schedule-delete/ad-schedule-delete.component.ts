import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {ScheduleService} from '../../../../scanner/scanner-config/schedule/shared/services/schedule.service';
import {ScheduleModel} from '../../../../scanner/shared/model/schedule.model';
import {UtmToastService} from '../../../../shared/alert/utm-toast.service';

@Component({
  selector: 'app-active-directory-schedule-delete',
  templateUrl: './ad-schedule-delete.component.html',
  styleUrls: ['./ad-schedule-delete.component.scss']
})
export class AdScheduleDeleteComponent implements OnInit {
  @Input() schedule: ScheduleModel;
  @Output() scheduleDeleted = new EventEmitter<string>();

  constructor(public activeModal: NgbActiveModal,
              private scheduleService: ScheduleService,
              private utmToastService: UtmToastService) {
  }

  ngOnInit() {
  }

  deleteSchedule() {
    this.scheduleService.delete(this.schedule.uuid)
      .subscribe(() => {
        this.utmToastService.showSuccessBottom('adSchedule.messages.deletedSuccess');
        this.activeModal.close();
        this.scheduleDeleted.emit('deleted');
      }, () => {
        this.utmToastService.showError('adSchedule.messages.deleteErrorTitle',
          'adSchedule.messages.deleteErrorMessage');
      });
  }

}
