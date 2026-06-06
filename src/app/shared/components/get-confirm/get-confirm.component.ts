import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Iproduct } from '../../models/Iproduct';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit{
  msg!:Iproduct

  constructor(private _matRef:MatDialogRef<GetConfirmComponent>,
    @Inject (MAT_DIALOG_DATA)data: Iproduct
  ){
    this.msg=data
  }
ngOnInit(): void {

}

onClose(flag: boolean){
  this._matRef.close(flag)

}
}
