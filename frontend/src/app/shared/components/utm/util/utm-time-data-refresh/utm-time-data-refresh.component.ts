import {Component, OnInit} from '@angular/core';
import {DashboardRefreshOption, TIME_DASHBOARD_REFRESH} from '../../../../constants/time-refresh.const';

@Component({
  selector: 'app-utm-time-data-refresh',
  templateUrl: './utm-time-data-refresh.component.html',
  styleUrls: ['./utm-time-data-refresh.component.scss']
})
export class UtmTimeDataRefreshComponent implements OnInit {
  times = TIME_DASHBOARD_REFRESH;
  timeRefresh: DashboardRefreshOption = this.times[0];

  constructor() {
  }

  ngOnInit() {
  }

}
