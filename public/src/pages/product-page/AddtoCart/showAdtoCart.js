const productTemplate = document.querySelector("#productTemplate");
const productContainer = document.querySelector(".addtocartProducts-cont");



import { GetDataFromLocalFAC } from "../../../../../GetDataFromLocalFAC";
import { getProductsFromLs } from "../../../../../getProductsFromLs";
import { incrementDecrement } from "../../../../../incrementDecrement";
import { removeProductFromCart } from "../../../../../removeProductFromCart";
import products from "/Api/products.json" ;

// console.log((products));


let cartProducts = getProductsFromLs();


let filterProducts  = products.filter((curProd) =>{
   return  cartProducts.some((curElem) => curElem.id === curProd.id)
})

 filterProducts.forEach((curProd) => {

    const {id , name , category , image , stock , price} = curProd;

    let productClone  = document.importNode(productTemplate.content , true);

    let localProductsData = GetDataFromLocalFAC(id , price , stock )

    productClone.querySelector("#cardValue").setAttribute("id" , `card${id}`)

    productClone.querySelector('.category').innerText = category ;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productName").innerText = name;
    productClone.querySelector(".productPrice").innerText = `$${localProductsData.price}`;
    productClone.querySelector(".productQuantity").innerText = localProductsData.quantity;


    productClone.querySelector(".stockElement").addEventListener("click" , (event) =>{
      incrementDecrement(event ,id , price , stock);
    })


    productClone.querySelector("#removeAdtocartBtn").addEventListener("click" , (event) =>{
        removeProductFromCart(id);
    })

    productContainer.appendChild(productClone)
    
 })
