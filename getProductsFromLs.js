import { updatedCartValue } from "./updatedCartValue";


export const getProductsFromLs = () => {

    // let getProductsFromLs = JSON.parse(localStorage.getItem("cartProductLs"));

    let getProductsFromLs = JSON.parse(localStorage.getItem("cartProductLs"));

    if (!Array.isArray(getProductsFromLs)) {
        return [];
    }

    updatedCartValue(getProductsFromLs);

    return getProductsFromLs;
}