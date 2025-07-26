import { addToCartFunc } from "./addToCartFunc";
import { HomeQuantityToggle } from "./homeQuantityToggle";

const productTemplate = document.querySelector("#productTemplate");
const productContainer = document.querySelector("#productContainer");



export const showProductsContainer = (products) =>{
    
    if(!products){
        return false ;
    }

    products.forEach((currProd) =>{
        // console.log(currProd);
        const {id , name , description , brand , category , stock , price , actual_price , image} = currProd ;

        const ProductClone = document.importNode(productTemplate.content , true);

        ProductClone.querySelector("#cardValue").setAttribute("id" , `card${id}`)

        ProductClone.querySelector(".productName").innerText = name;
        ProductClone.querySelector(".productPrice").innerText = `$${price - 765}`;
        ProductClone.querySelector(".productActualPrice").innerText = `$${price}`;
        ProductClone.querySelector(".productImage").src = image;
        ProductClone.querySelector(".productImage").alt = brand;
        ProductClone.querySelector(".productStock").innerText = stock;
        ProductClone.querySelector(".category").innerText = category;
        ProductClone.querySelector(".productDescription").innerText = description;


        ProductClone.querySelector(".stockElement").addEventListener('click' , (e) =>{
            
            HomeQuantityToggle(e , id , stock)
            
        })


        // Add to cart funtionality 
        ProductClone.querySelector(".addto-cart-button").addEventListener("click" , (e)=>{
            

            addToCartFunc(e , id , stock , name);
        })


        productContainer.append(ProductClone)
        // console.log(ProductClone);
        
        
    })
}