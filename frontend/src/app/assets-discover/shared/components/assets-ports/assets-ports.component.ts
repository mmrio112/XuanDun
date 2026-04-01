import {Component, Input, OnInit} from '@angular/core';
import {NetScanPortsType} from '../../types/net-scan-ports.type';

@Component({
  selector: 'app-assets-ports',
  templateUrl: './assets-ports.component.html',
  styleUrls: ['./assets-ports.component.scss']
})
export class AssetsPortsComponent implements OnInit {
  @Input() ports: NetScanPortsType[];
  totalItems: number;
  page = 1;
  itemsPerPage = 10;
  pageStart = 0;
  pageEnd = 10;

  constructor() {
  }

  ngOnInit() {
    this.totalItems = this.ports.length;
  }

  loadPage(page: number) {
    this.pageEnd = this.page * this.itemsPerPage;
    this.pageStart = this.pageEnd - this.itemsPerPage;
  }

  resolveStatusClass(status: string): string {
    switch (this.normalizeStatus(status)) {
      case 'Open':
        return 'text-success';
      case 'Close':
        return 'text-danger';
      default:
        return 'text-info';
    }
  }

  resolveStatusLabel(status: string): string {
    switch (this.normalizeStatus(status)) {
      case 'Open':
        return 'asset.port.status.open';
      case 'Close':
        return 'asset.port.status.close';
      case 'Filtered':
        return 'asset.port.status.filtered';
      case 'Unknown':
        return 'asset.port.status.unknown';
      default:
        return status;
    }
  }

  private normalizeStatus(status: string): string {
    switch ((status || '').trim().toLowerCase()) {
      case 'asset.port.status.open':
      case 'open':
        return 'Open';
      case 'asset.port.status.close':
      case 'close':
        return 'Close';
      case 'asset.port.status.filtered':
      case 'filtered':
        return 'Filtered';
      case 'asset.port.status.unknown':
      case 'unknown':
        return 'Unknown';
      default:
        return status;
    }
  }
}
