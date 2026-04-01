import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UtmToastService} from '../../../../shared/alert/utm-toast.service';
import {NetScanPortsType} from '../../types/net-scan-ports.type';

@Component({
  selector: 'app-asset-port-create',
  templateUrl: './asset-port-create.component.html',
  styleUrls: ['./asset-port-create.component.css']
})
export class AssetPortCreateComponent implements OnInit {
  formPort: FormGroup;
  @Input() ports: NetScanPortsType[];
  @Output() portCreated = new EventEmitter<NetScanPortsType[]>();
  @Output() portValid = new EventEmitter<boolean>();
  portStatus = [
    {value: 'Open', labelKey: 'asset.port.status.open'},
    {value: 'Close', labelKey: 'asset.port.status.close'},
    {value: 'Filtered', labelKey: 'asset.port.status.filtered'},
    {value: 'Unknown', labelKey: 'asset.port.status.unknown'}
  ];

  constructor(private toastService: UtmToastService,
              private fb: FormBuilder) {
  }

  get portFormArray() {
    return this.formPort.controls.portFormArray as FormArray;
  }

  ngOnInit() {
    this.initForm();

    if (this.ports) {
      this.setFormValue();
    }

    this.portFormArray.valueChanges.subscribe(value => {
      if (this.portFormArray.valid) {
        this.portCreated.emit(this.portFormArray.value);
      }
      this.portValid.emit(this.portFormArray.valid);

    });
  }

  setFormValue() {
    for (const port of this.ports) {
      this.addPort(port);
    }
  }

  initForm() {
    this.formPort = this.fb.group({
      portFormArray: this.fb.array([])
    });
  }

  addPort(port?: NetScanPortsType) {
    this.portFormArray.push(this.fb.group({
      port: [port ? port.port : '', [Validators.required]],
      tcp: [port ? this.normalizeStatusValue(port.tcp) : '', [Validators.required]],
      udp: [port ? this.normalizeStatusValue(port.udp) : '', [Validators.required]],
    }));
  }

  deletePort(index) {
    this.portFormArray.removeAt(index);
    if (!isNaN(index - 1)) {
      this.portFormArray.at(index - 1).get('ports').setValue(null);
    }
  }

  private normalizeStatusValue(status: string): string {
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
