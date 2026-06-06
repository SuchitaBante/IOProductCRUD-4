import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],

})
export class ProductListComponent {

  constructor(private _matDialog: MatDialog) { }


  @Input() getAllProducts!: Iproduct[]

  @Output() emitEditObj: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();
  @Output() emitRemoveId: EventEmitter<string> =
    new EventEmitter<string>();
  onEditProduct(editObj: Iproduct) {
    this.emitEditObj.emit(editObj)

  }
  onRemoveProduct(removeId: string) {
    let config = new MatDialogConfig()
    config.width = '400px';
    config.disableClose = true
    config.data = `Are you sure you want to Remove the Product with Id ${removeId}...?`

    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe(getConfirm => {
      if (getConfirm) {
        this.emitRemoveId.emit(removeId)
      }
    })

  }
}
