export const HomeQuantityToggle = (e , id , stock) =>{
    const currProductCard = document.querySelector(`#card${id}`);

    // console.log(currProductCard);

    const productQuantity = currProductCard.querySelector(".productQuantity");

    // console.log(productQuantity);
    let quantity =  parseInt(productQuantity.getAttribute("data-quantity")) || 1;


    if(e.target.classList.contains("cartIncrement")){
        if(quantity < stock){

            quantity += 1 ;
        }else if(quantity === stock){

            alert("stock limit reached !")
        }
    }


    if(e.target.classList.contains("cartDecrement")){
        if(quantity > 1){
            
            quantity -= 1 ;
        }
    }

    productQuantity.innerText  = quantity ;
    productQuantity.setAttribute("data-quantity" , quantity.toString());

    // console.log(Quantity);
    

    return quantity;
    
}