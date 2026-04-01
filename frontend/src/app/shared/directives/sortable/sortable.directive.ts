import {Directive, EventEmitter, HostBinding, HostListener, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import {SORT_ROTATE} from './const/sort.const';
import {SortDirection} from './type/sort-direction.type';
import {SortEvent} from './type/sort-event';

@Directive({
  selector: 'th[appColumnSortable]'
})

export class SortableDirective implements OnChanges {
  @Input() sortable: string;
  @Input() direction: SortDirection = '';
  @Input() isSortable = true;
  @Output() sort = new EventEmitter<SortEvent | string>();
  @Input() sortEvent: SortEvent;

  constructor() {
  }

  @HostBinding('class.utm-table-sort-desc')
  get isDesc(): boolean {
    return this.direction === 'asc';
  }

  @HostBinding('class.utm-table-sort-asc')
  get isAsc(): boolean {
    return this.direction === 'desc';
  }

  @HostBinding('class.utm-table-sort-none')
  get isNone(): boolean {
    return this.direction === '';
  }

  @HostListener('click')
  rotate() {
    if (this.isSortable) {
      this.direction = SORT_ROTATE[this.direction];
      this.sort.emit({ column: this.sortable, direction: this.direction });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    // console.log(changes);
    // if (changes && !changes.sortEvent.firstChange) {
    //   if (this.sortEvent.column === this.sortable) {
    //     this.direction = changes.sortEvent.currentValue.direction;
    //     console.log(' change sort event ' + this.direction);
    //   } else {
    //     this.direction = '';
    //   }
    // }
  }

}
