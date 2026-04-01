import {Component, OnInit} from '@angular/core';
import {LocalStorageService} from 'ngx-webstorage';
import {RefreshService} from '../../../../services/util/refresh.service';
import {PAUSED_DASHBOARD_REFRESH, TIME_DASHBOARD_REFRESH} from "../../../../constants/time-refresh.const";

export const TIME_REFRESH = 'TIME_REFRESH';
@Component({
  selector: 'app-refresh-filter',
  templateUrl: 'refresh-filter.component.html',
  styleUrls: ['refresh-filter.component.css']
})
export class RefreshFilterComponent implements OnInit {
  show = false;
  refreshIntervals = [
    ...TIME_DASHBOARD_REFRESH,
    PAUSED_DASHBOARD_REFRESH,
  ];
  selectedInterval = 0;
  constructor(private refreshService: RefreshService,
              private storage: LocalStorageService) {
  }
  ngOnInit(): void {
    const time = this.storage.retrieve(TIME_REFRESH);
    if (time && time > 0) {
      this.selectedInterval = time;
      this.apply();
    }
  }

  apply() {
    this.storage.store(TIME_REFRESH, this.selectedInterval);
    if (this.selectedInterval !== 0) {
      this.refreshService.setRefreshInterval(this.selectedInterval);
    } else {
      this.refreshService.stopInterval();
    }
  }
}
