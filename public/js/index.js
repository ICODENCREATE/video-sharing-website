fetch("https://dummyjson.com/products?limit=150")
  .then(function (resp) {
    return resp.json();
  })
  .then(function (data) {
    let products = data.products;
    let count = products.length;
    const itemCount = document.getElementById("item-count");
    itemCount.textContent = `Number of photos being displayed: ${count}`;
    let container = document.getElementById("container");
    itemString = "";
    products.forEach(function (product) {
      itemString += `
<div id="product-${product.id}" class="product-card">
    <img class="product-img" src="${product.thumbnail}" alt="">
    <p class="product-title">${product.title}</p>
    <p class="product-price">${product.price}</p>
</div>
        `;
    });
    container.innerHTML = itemString;
    [...document.getElementsByClassName("product-card")].forEach((e) => {
      e.addEventListener("click", (ev) => {
        const ele = ev.currentTarget;
        ele.style.pointerEvents = "none";
        ele.classList.add("fade-out");

        setTimeout(() => {
          ele.remove();
          count--;
          itemCount.textContent = `Number of photos being displayed: ${count}`;
        }, 1000);
      });
    });
  })
  .catch(function (err) {
    console.error(err);
  });
