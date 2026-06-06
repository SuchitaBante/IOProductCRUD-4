import { Component, EventEmitter, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/Iproduct';
import { Input } from '@angular/core';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit{

  ngOnInit(): void {
    
  }
ngOnChanges(changes:SimpleChanges):void{
  if(!!changes['editObj'].currentValue){
    this.productForm.form.patchValue(this.editObj)
    this.isInEditMode=true
  }

}




  @ViewChild('productForm') productForm!:NgForm

  @Input()editObj!:Iproduct

  @Output()emitNewObj: EventEmitter<Iproduct>= new EventEmitter<Iproduct>();
  @Output()emitUpdatedObj:EventEmitter<Iproduct> = new EventEmitter<Iproduct>();
  isInEditMode:boolean=false

onAddProduct(){
  if(this.productForm.valid){
    let NEW_obj: Iproduct={
      ...this.productForm.value,
      productId:Date.now().toString()
    }
    this.emitNewObj.emit(NEW_obj)
    this.productForm.reset()
  }

}
onUpdateProduct(){
  if(this.productForm.valid){
    let Updated_Obj:Iproduct={
      ...this.productForm.form.value,
      productId:this.editObj.productId
    }
    this.emitUpdatedObj.emit(Updated_Obj)
  }

}
}
