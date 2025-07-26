import "./public/src/main.css";


import products from "./Api/products.json" ;
import { showProductsContainer } from "./showProductsContainer";
// console.log(products);

// Define the showProductsContainer for show case products from template element to product container in the index.html

showProductsContainer(products);

