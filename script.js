let productcontainer = document.querySelector(".product-container");

let reloadbtn = document.querySelector(".reloadbtn");

let countpr = document.querySelector(".count-pr")

let counttext = document.querySelector(".count-text")

reloadbtn.addEventListener("click", function () {
  productcontainer.innerHTML = "";

  let api = fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())

    .then((data) => {
      data.forEach((product) => {
        console.log(product);

        productcontainer.innerHTML += `<div class="product-card">
                <img src="${product.image}" alt="">
                <h1 class="product-title">${product.title}</h1>
                <p class="product-summary">${product.description}</p>
                <h1 class="product-price">$${product.price}</h1>
                <h1 class="product-rating">Rating: ${product.rating.rate}</h1>
            </div>`;
      });
      countpr.textContent = data.length
    });

    reloadbtn.innerText = "ReloadedProduct";
    counttext.textContent = "Product Loaded"

});
