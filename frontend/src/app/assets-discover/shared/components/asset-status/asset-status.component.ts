import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {UtmDataInputStatus} from '../../types/data-source-input.type';
import {NetScanType} from '../../types/net-scan.type';

@Component({
  selector: 'app-asset-status',
  templateUrl: './asset-status.component.html',
  styleUrls: ['./asset-status.component.scss']
})
export class AssetStatusComponent implements OnInit, OnChanges {
  @Input() asset: NetScanType;
  statusClass: string;
  statusLabel: string;
  statusLabelParams: { count?: number } = {};

  constructor() {
  }

  ngOnInit() {
    this.statusClass = this.getClass();
    this.statusLabel = this.getLabel();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes.asset) {
      this.statusClass = this.getClass();
      this.statusLabel = this.getLabel();
    }
  }

  getDisconnected(data: UtmDataInputStatus[]): number {
    if (this.asset.agent && !this.asset.assetAlive) {
      return data.length;
    }
    if (data.length > 0) {
      return data.filter(value => value.down).length;
    } else {
      return -1;
    }
  }

  getClass(): string {
    if (!this.asset.assetAlive) {
      return 'text-danger';
    } else if (this.asset.assetAlive && this.asset.agent) {
      return 'text-success';
    } else {
      return this.getDisconnected(this.asset.dataInputList) === 0 ? 'text-success'
        : this.getDisconnected(this.asset.dataInputList) > 0 ? 'text-warning-800' : 'text-muted';
    }
  }

  getLabel(): string {
    this.statusLabelParams = {};
    if (!this.asset.assetAlive) {
      return 'asset.status.disconnected';
    } else if (this.asset.assetAlive && this.asset.agent) {
      return 'asset.status.connected';
    } else {
      const disconnected = this.getDisconnected(this.asset.dataInputList);
      if (disconnected === 0) {
        return 'asset.view.messages.allConnected';
      }
      if (disconnected > 0) {
        this.statusLabelParams = {count: disconnected};
        return 'asset.view.messages.delayed';
      }
      return 'asset.view.messages.unknown';
    }
  }

}
