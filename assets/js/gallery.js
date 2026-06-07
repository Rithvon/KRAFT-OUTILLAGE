/* ==========================================================================
   GALLERY — Grille masonry + modal produit
   ========================================================================== */

/* Injecte le modal Bootstrap une seule fois dans le DOM */
function _creerModal() {
    if (document.getElementById("modalProduit")) return;
    const html = `
    <div class="modal fade" id="modalProduit" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content border-0 shadow-lg overflow-hidden">
                <button type="button" class="btn-close position-absolute top-0 end-0 m-3 z-3 bg-white rounded-circle shadow-sm"
                        data-bs-dismiss="modal" aria-label="Fermer"></button>
                <div class="row g-0">
                    <!-- Image -->
                    <div class="col-md-5 modal-img-col">
                        <img id="modal-img" src="" alt="">
                    </div>
                    <!-- Infos -->
                    <div class="col-md-7 d-flex flex-column p-4">
                        <small id="modal-categorie" class="text-primary fw-semibold text-uppercase mb-1"></small>
                        <h4 id="modal-nom" class="fw-bold text-dark mb-2"></h4>

                        <div class="modal-stars mb-1" id="modal-stars"></div>
                        <small class="text-muted mb-3" id="modal-avis"></small>

                        <div class="d-flex align-items-baseline gap-2 mb-3">
                            <span id="modal-prix" class="fs-3 fw-bold text-primary"></span>
                            <small class="text-muted">TVA incluse</small>
                        </div>

                        <ul class="list-unstyled small text-muted mb-4">
                            <li class="mb-1"><i class="fa-solid fa-shield-halved text-primary me-2"></i>Garantie Pro 5 ans</li>
                            <li class="mb-1"><i class="fa-solid fa-truck-fast text-primary me-2"></i>Livraison 24h en Belgique</li>
                            <li><i class="fa-solid fa-rotate-left text-primary me-2"></i>Retour gratuit sous 30 jours</li>
                        </ul>

                        <div class="d-flex align-items-center gap-3 mb-3">
                            <div class="qty-control">
                                <button id="modal-moins" type="button">−</button>
                                <input type="number" id="modal-qty" value="1" min="1" max="99" readonly>
                                <button id="modal-plus" type="button">+</button>
                            </div>
                            <small class="text-muted">En stock</small>
                        </div>

                        <div class="d-flex flex-column gap-2">
                            <button id="modal-btn-panier" class="btn btn-primary btn-lg fw-bold btn-ajouter-panier" data-id="">
                                <i class="fa-solid fa-cart-plus me-2"></i>Ajouter au panier
                            </button>
                            <a href="panier.html" class="btn btn-outline-secondary">
                                <i class="fa-solid fa-cart-shopping me-2"></i>Voir le panier
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML("beforeend", html);

    /* Contrôles quantité */
    document.getElementById("modal-moins").addEventListener("click", () => {
        const inp = document.getElementById("modal-qty");
        if (+inp.value > 1) inp.value = +inp.value - 1;
    });
    document.getElementById("modal-plus").addEventListener("click", () => {
        const inp = document.getElementById("modal-qty");
        if (+inp.value < 99) inp.value = +inp.value + 1;
    });
}

/* Génère les étoiles selon une note sur 5 */
function _etoiles(note) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(note)) html += '<i class="fa-solid fa-star"></i>';
        else if (i - note < 1)    html += '<i class="fa-solid fa-star-half-stroke"></i>';
        else                      html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
}

/* Ouvre le modal avec les données du produit */
function _ouvrirModal(produit) {
    document.getElementById("modal-img").src = produit.image;
    document.getElementById("modal-img").alt = produit.nom;
    document.getElementById("modal-categorie").textContent = produit.categorie;
    document.getElementById("modal-nom").textContent = produit.nom;
    document.getElementById("modal-prix").textContent = produit.prix.toFixed(2).replace(".", ",") + " €";
    document.getElementById("modal-qty").value = 1;
    document.getElementById("modal-btn-panier").dataset.id = produit.id;

    const note = produit.note ?? 4.5;
    const avis = produit.avis ?? Math.floor(Math.random() * 80 + 20);
    document.getElementById("modal-stars").innerHTML = _etoiles(note);
    document.getElementById("modal-avis").textContent = `${avis} avis vérifiés`;

    const modal = new bootstrap.Modal(document.getElementById("modalProduit"));
    modal.show();
}

/* Génère les cartes produits dans le conteneur #gallery (masonry) */
function afficherProduits(listeProduits) {
    _creerModal();
    const conteneur = document.getElementById("gallery");
    if (!conteneur) return;
    conteneur.innerHTML = "";

    listeProduits.forEach((produit, i) => {
        const item = document.createElement("div");
        item.className = "masonry-item";
        item.style.animationDelay = `${i * 0.05}s`;

        item.innerHTML = `
            <div class="card product-card border-0 shadow-sm">
                <div class="product-img-wrapper">
                    <img src="${produit.image}"
                         class="product-thumb"
                         alt="${produit.nom}"
                         data-id="${produit.id}">
                    <div class="product-img-overlay">
                        <span class="badge bg-white text-dark fw-semibold px-3 py-2 shadow-sm">
                            <i class="fa-solid fa-magnifying-glass me-1"></i>Aperçu rapide
                        </span>
                    </div>
                </div>
                <div class="card-body p-3">
                    <small class="text-muted d-block mb-1">${produit.categorie}</small>
                    <h6 class="fw-bold mb-1 text-dark">${produit.nom}</h6>
                    <div class="d-flex align-items-center justify-content-between mt-2">
                        <span class="fw-bold text-primary fs-6">${produit.prix.toFixed(2).replace(".", ",")} €</span>
                        <button class="btn btn-primary btn-sm btn-ajouter-panier" data-id="${produit.id}" title="Ajouter au panier">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>`;

        /* Clic image → modal */
        const wrapper = item.querySelector(".product-img-wrapper");
        wrapper.addEventListener("click", () => _ouvrirModal(produit));

        conteneur.appendChild(item);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    /* boutique.html : affiche tout le catalogue */
    if (typeof catalogue !== "undefined" && document.getElementById("gallery")) {
        afficherProduits(catalogue);
    }
});
