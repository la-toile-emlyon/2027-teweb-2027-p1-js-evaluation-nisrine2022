const folderName = "smartphones";
let products;

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  afficherProducts(products);
});

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
 
let conteneur = document.querySelector("#productsContainer");
console.log(conteneur);

function createProductCard(product) {
  const carte = `
    <article class="product-card">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          <img src="${product.thumbnail}" alt="${product.title}, vue de face">
        </a>
        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
            <i class="fa-regular fa-heart" aria-hidden="true"></i>
            <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <a href="product.html?id=${product.id}">
          <h3>${product.title}</h3>
        </a>
        <p class="product-description">${product.description}</p>
        <div class="product-meta flex align-center space-between">
          <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
          <span class="product-stock">${product.stock} en stock</span>
        </div>
        <p class="product-price">${product.price} €</p>
      </div>
    </article>
  `;
  return carte;
}

function afficherProducts(products) {
  conteneur.innerHTML = '';

  products.forEach(product => {
    const carte = createProductCard(product);
    conteneur.insertAdjacentHTML('beforeend', carte);
  });

  activerFavoris();
}

function activerFavoris() {
  let boutons = document.querySelectorAll('.favorite-button');
  console.log(boutons);
  
  boutons.forEach(bouton => {
    bouton.addEventListener('click', function() {
      let carte = bouton.closest('.product-card');
      carte.classList.toggle('is-favorite');
    });
  });
}

let selectTri = document.querySelector('#sort-products');
let inputPrixMax = document.querySelector('#max-price');
let textePrixMax = document.querySelector('.control-hint');
let inputRecherche = document.querySelector('#search-products');
let checkboxesMarques = document.querySelectorAll('.brand-options input[type="checkbox"]');

function filtrerEtTrier() {
  let resultat = [...products];

  let texte = inputRecherche.value.toLowerCase();
  if (texte !== '') {
    resultat = resultat.filter(p => p.title.toLowerCase().includes(texte));
  }

  let marquesCochees = [];
  checkboxesMarques.forEach(cb => {
    if (cb.checked) {
      marquesCochees.push(cb.value.toLowerCase());
    }
  });
  if (marquesCochees.length > 0) {
    resultat = resultat.filter(p => marquesCochees.includes(p.brand.toLowerCase()));
  }

  let prixMax = Number(inputPrixMax.value);
  textePrixMax.textContent = `(${prixMax} €)`;
  resultat = resultat.filter(p => p.price <= prixMax);

  let tri = selectTri.value;
  if (tri === 'price-ascending') {
    resultat.sort((a, b) => a.price - b.price);
  } else if (tri === 'price-descending') {
    resultat.sort((a, b) => b.price - a.price);
  } else if (tri === 'rating-ascending') {
    resultat.sort((a, b) => a.rating - b.rating);
  } else if (tri === 'rating-descending') {
    resultat.sort((a, b) => b.rating - a.rating);
  } else if (tri === 'alphabetical') {
    resultat.sort((a, b) => a.title.localeCompare(b.title));
  }

  afficherProducts(resultat);
}

selectTri.addEventListener('change', filtrerEtTrier);
inputPrixMax.addEventListener('input', filtrerEtTrier);
inputRecherche.addEventListener('input', filtrerEtTrier);
checkboxesMarques.forEach(cb => {
  cb.addEventListener('change', filtrerEtTrier);
});
