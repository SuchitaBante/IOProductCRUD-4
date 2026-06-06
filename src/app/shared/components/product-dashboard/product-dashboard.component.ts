import { Component } from '@angular/core';
import { Iproduct } from '../../models/Iproduct';
import { SnackBarService } from '../../services/snackBar';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent {

  editObjPatch!:Iproduct
  constructor(private _snackBar:SnackBarService){}
prodArr: Array<Iproduct> =[
  
  {
    "productId": "G101",
    "productName": "Fresh Milk",
    "price": 60,
    "imageUrl": "https://images.pexels.com/photos/248412/pexels-photo-248412.jpeg"
  },
  {
    "productId": "G102",
    "productName": "Brown Bread",
    "price": 45,
    "imageUrl": "https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg"
  },
  {
    "productId": "G103",
    "productName": "Bananas",
    "price": 50,
    "imageUrl": "https://images.pexels.com/photos/1093038/pexels-photo-1093038.jpeg"
  },
  {
    "productId": "G104",
    "productName": "Tomatoes",
    "price": 40,
    "imageUrl": "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg"
  },
  {
    "productId": "G105",
    "productName": "Basmati Rice",
    "price": 120,
    "imageUrl": "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg"
  },
  {
    "productId": "G106",
    "productName": "Eggs",
    "price": 90,
    "imageUrl": "https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg"
  },
  {
    "productId": "G107",
    "productName": "Apple Juice",
    "price": 110,
    "imageUrl": "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg"
  },
  {
    "productId": "G108",
    "productName": "Potato Chips",
    "price": 30,
    "imageUrl": "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg"
  }
]
getNewProduct(newObj:Iproduct){
  this.prodArr.unshift(newObj)
  this._snackBar.openSnackBar(`The Product with Id ${newObj.productId} is Added Successfully...!!!`)

}
getEditedProduct(editObj:Iproduct){
  this.editObjPatch=editObj

}
getUpdatedProduct(updatedObj:Iproduct){
  let GETINDEX=this.prodArr.findIndex((p)=> p.productId===updatedObj.productId)
  this.prodArr[GETINDEX]=updatedObj
this._snackBar.openSnackBar(`The Product with id ${updatedObj.productId}is Updated Successfully...`)
}
getRemovedProduct(removeId: string) {
  let GETINDEX = this.prodArr.findIndex(
    (p) => p.productId === removeId
  );

  this.prodArr.splice(GETINDEX, 1);

  this._snackBar.openSnackBar(
    `The Product with Id ${removeId} is Removed Successfully...!!!`
  );
}

}



