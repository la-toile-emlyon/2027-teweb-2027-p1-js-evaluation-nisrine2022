const params = new URLSearchParams(document.location.search)
const productId = Number(params.get("id"))


fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    const product = data.products.find(p => p.id === productId)
    console.log(product)

// ÉCRIRE VOTRE JS ICI
if (product) {
      // Titre de l'onglet et fil d'Ariane
      document.title = `${product.title} – La Toile`;
      document.querySelector(".product-breadcrumb li[aria-current='page']").textContent = product.title;

      // Image principale et miniatures
      const mainImg = document.querySelector(".product-main-image img");
      mainImg.src = product.images[0] || product.thumbnail;
      mainImg.alt = `${product.title}, vue principale`;

      const thumbnailsContainer = document.querySelector(".product-thumbnails");
      thumbnailsContainer.innerHTML = "";
      product.images.forEach((imgUrl, index) => {
        thumbnailsContainer.innerHTML += `<img src="${imgUrl}" alt="${product.title}, vue ${index + 1}">`;
      });

      // Infos principales (marque, titre, note, prix, stock, description, référence)
      document.querySelector(".product-brand").textContent = product.brand;
      document.querySelector("#product-title").textContent = product.title;
      document.querySelector(".product-rating span:last-child").textContent = `${product.rating} / 5`;
      document.querySelector(".product-price").textContent = `${product.price} €`;
      document.querySelector(".product-availability").innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock – ${product.stock} disponibles`;
      document.querySelector(".product-short-description").textContent = product.description;
      document.querySelector(".product-reference").textContent = `Référence produit : ${product.id}`;
    }

});