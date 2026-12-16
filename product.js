const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))


fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product)

// ÉCRIRE VOTRE JS ICI
afficherProduct(product);
});

function afficherProduct(product) {
  let conteneur = document.querySelector('.product-detail');

  let carte = `
    <div class="product-gallery">
      <div class="product-main-image">
        <img src="${product.thumbnail}" alt="${product.title}, vue de face">
      </div>
    </div>

    <div class="product-summary">
      <p class="product-brand">${product.brand}</p>
      <h1 id="product-title">${product.title}</h1>
      <div class="product-rating flex align-center">
        <span><i class="fa-solid fa-star" aria-hidden="true"></i></span>
        <span>${product.rating} / 5</span>
      </div>
      <p class="product-price">${product.price} €</p>
      <p class="product-availability">
        <i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock – ${product.stock} disponibles
      </p>
      <p class="product-short-description">${product.description}</p>
      <p class="product-reference">Référence produit : ${product.id}</p>
    </div>
  `;

  conteneur.innerHTML = '';
  conteneur.insertAdjacentHTML('beforeend', carte);
} 