let addToCartBtn = document.querySelector(".add-to-cart-button");


export const updatedCartValue = (currProd) => {

    return addToCartBtn.innerHTML = `              <img
                src="/src/images/AddtoCart.png"
                alt="AddtoCart icon"
                id="addtocart"
                loading="lazy"
                width="40"
                height="40"
              />
              <!-- Cart Counter -->
              <span class="counter" aria-label="Cart items">${currProd.length}</span>`

}