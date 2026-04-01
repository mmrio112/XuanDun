import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';
import {UtmToastService} from '../../../shared/alert/utm-toast.service';
import {AdTrackerService} from '../shared/services/ad-tracker.service';
import {AdTrackerType} from '../shared/type/ad-tracker.type';

@Component({
  selector: 'app-ad-tracker-delete',
  templateUrl: './ad-tracker-delete.component.html',
  styleUrls: ['./ad-tracker-delete.component.scss']
})
export class AdTrackerDeleteComponent implements OnInit {
  @Input() tracker: AdTrackerType;
  @Output() trackerDeleted = new EventEmitter<string>();

  constructor(public activeModal: NgbActiveModal,
              private adTrackerService: AdTrackerService,
              private utmToastService: UtmToastService) {
  }

  ngOnInit() {
  }

  deleteTracker() {
    this.adTrackerService.delete(this.tracker.id).subscribe(() => {
      this.trackerDeleted.emit('tracker deleted');
      this.utmToastService.showSuccessBottom('adTracker.messages.deletedSuccess');
      this.activeModal.close();
    }, () => {
      this.utmToastService.showError('adTracker.messages.deleteErrorTitle',
        'adTracker.messages.deleteErrorMessage');
    });
  }
}
