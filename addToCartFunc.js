import { getProductsFromLs } from "./getProductsFromLs";
import { updatedCartValue } from "./updatedCartValue";

// Cart data fetch kiya localStorage se
getProductsFromLs();

export const addToCartFunc = (e, id, stock, name) => {
    // Purana cart data uthaya
    let arrOfproductsFromLoc = getProductsFromLs();

    // Us product ka DOM element find kiya
    const currProductElement = document.querySelector(`#card${id}`);

    // Product ki price aur quantity uthai
    let price = currProductElement.querySelector(".productPrice").innerText;
    let quantity = currProductElement.querySelector(".productQuantity").innerText;

    // Price ko number banaya
    price = price.replace("$", "");
    price = Number(price);

    // Quantity ko number mein convert kiya
    quantity = Number(quantity);

    // Final price calculate kiya
    let finalPrice = (price * quantity).toFixed(2);

    // Check kiya ke product already cart mein hai ya nahi
    let existinprodvalue = arrOfproductsFromLoc.find(prod => prod.id === id);

    if (existinprodvalue) {
        // Agar quantity same hai to kuch update nahi karo
        if (existinprodvalue.quantity === quantity) {
            return false; // No change needed
        }

        // Quantity different hai → update product in cart
        const updatedCartArray = arrOfproductsFromLoc.map(prod => {
            if (prod.id === id) {
                const newQuantity = quantity;
                const newPrice = (price * newQuantity).toFixed(2);
                return {
                    ...prod,
                    quantity: newQuantity,
                    price: Number(newPrice)
                };
            }
            return prod;
        });

        // Update localStorage and cart badge
        localStorage.setItem("cartProductLs", JSON.stringify(updatedCartArray));
        updatedCartValue(updatedCartArray);
        return false;
    }

    // Agar product pehle cart mein nahi tha, to naya product add karo
    const newCartProduct = {
        id,
        quantity,
        price: Number(finalPrice)
    };

    arrOfproductsFromLoc.push(newCartProduct);

    // LocalStorage update
    localStorage.setItem("cartProductLs", JSON.stringify(arrOfproductsFromLoc));

    // Cart badge update
    updatedCartValue(arrOfproductsFromLoc);
};
