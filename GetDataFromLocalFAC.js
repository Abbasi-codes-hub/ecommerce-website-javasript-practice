import { getProductsFromLs } from "./getProductsFromLs";

export const GetDataFromLocalFAC = (id , price , stock) =>{
    let cartProducts = getProductsFromLs();

    let existingProduct = cartProducts.find((curProd) => curProd.id === id);

    let quantity = 1 ; 

    if(existingProduct){
        quantity = existingProduct.quantity ; 
        price = existingProduct.price ;
    }

    return {quantity , price}
}