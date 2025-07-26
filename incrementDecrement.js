import { getProductsFromLs } from "./getProductsFromLs";

export const incrementDecrement = (event, id, price, stock) => {
    const currProductCard = document.querySelector(`#card${id}`);

    // console.log(currProductCard);

    const productQuantity = currProductCard.querySelector(".productQuantity");

    const productPrice = document.querySelector(".productPrice");

    let quantity = 1;
    let localstoragePrice = 0;

    let localCartProducts = getProductsFromLs();

    let existingProduct = localCartProducts.find((curProd) => curProd.id === id);

    if(existingProduct){
        quantity = Number(existingProduct.quantity);
        price = Number(existingProduct.price);
        // price.replace("$" , "");
    }else{
        localstoragePrice = price ;
        price = price;
    }

    
    if(event.target.classList.contains("cartIncrement")){
        if(quantity < stock){

            quantity += 1 ;
        }else if(quantity === stock){

            quantity = stock;
            localstoragePrice = price * stock ;
        }
    }


    if(event.target.classList.contains("cartDecrement")){
        if(quantity > 1){
            
            quantity -= 1 ;

        }
    }

    localstoragePrice  = price * quantity ;

    let updatedCart = {id , price , quantity} ; 

    updatedCart = localCartProducts.map((curProd) => {
        return (curProd.id === id) ? updatedCart : curProd ;

    })


    localStorage.setItem("cartProductLs" , JSON.stringify(updatedCart))
    console.log(quantity);
    
}