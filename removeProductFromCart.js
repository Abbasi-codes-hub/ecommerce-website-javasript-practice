import { getProductsFromLs } from "./getProductsFromLs";

import { updatedCartValue } from "./updatedCartValue";

export const removeProductFromCart = (id)=>{
    let cartProducts = getProductsFromLs();

    cartProducts = cartProducts.filter((currProd) => currProd.id !== id);

        localStorage.setItem("cartProductLs", JSON.stringify(cartProducts));

        let CurrDev = document.querySelector(`#card${id}`);
    if(cartProducts){
        
        CurrDev.remove()
    }

     updatedCartValue(cartProducts);
}