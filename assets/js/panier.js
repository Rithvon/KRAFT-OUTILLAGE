/* ==========================================================================
   PANIER — Logique complète de la page panier.html
   ========================================================================== */

/* Affiche le contenu du panier et met à jour les totaux */
function afficherPanier() {
    const corpsTableau = document.getElementById("panier-table-body");
    const compteurTitre = document.getElementById("page-cart-count");
    const elmtSousTotal = document.getElementById("summary-subtotal");
    const elmtTVA = document.getElementById("summary-tva");
    const elmtTotal = document.getElementById("summary-total");
    const boutonAcheter = document.getElementById("bouton-acheter");
    const boutonVider = document.getElementById("bouton-vider");

    if (!corpsTableau) return;

    const nombreArticles = panier.reduce((acc, a) => acc + a.quantite, 0);
    if (compteurTitre) compteurTitre.textContent = `(${nombreArticles})`;
    mettreAJourCompteur();

    // Panier vide : message dédié
    if (panier.length === 0) {
        corpsTableau.innerHTML = `
            <tr>
                <td colspan="3" class="text-center py-5 text-muted fs-5">
                    <i class="fa-solid fa-basket-shopping fs-2 mb-3 d-block text-secondary"></i>
                    Votre panier est actuellement vide.
                    <div class="mt-3"><a href="boutique.html" class="btn btn-outline-primary btn-sm">Découvrir la boutique</a></div>
                </td>
            </tr>`;
        if (elmtSousTotal) elmtSousTotal.textContent = "0,00 €";
        if (elmtTVA) elmtTVA.textContent = "0,00 €";
        if (elmtTotal) elmtTotal.textContent = "0,00 €";
        if (boutonAcheter) boutonAcheter.disabled = true;
        if (boutonVider) boutonVider.disabled = true;
        return;
    }

    if (boutonAcheter) boutonAcheter.disabled = false;
    if (boutonVider) boutonVider.disabled = false;

    // Construction des lignes
    corpsTableau.innerHTML = "";
    let totalTTC = 0;

    panier.forEach(article => {
        const produitInfo = catalogue.find(p => p.id === article.id);
        if (!produitInfo) return;

        const totalLigne = produitInfo.prix * article.quantite;
        totalTTC += totalLigne;

        const ligne = document.createElement("tr");
        ligne.innerHTML = `
            <td class="py-4 px-4">
                <div class="d-flex align-items-center">
                    <img src="${produitInfo.image}" alt="${produitInfo.nom}" class="rounded border" width="80" style="object-fit:cover;height:80px;">
                    <div class="ms-3">
                        <h6 class="fw-bold mb-1 text-dark">${produitInfo.nom}</h6>
                        <small class="text-muted d-block">Réf : ${produitInfo.id}</small>
                        <button class="btn btn-link btn-sm text-danger p-0 mt-2 text-decoration-none bouton-supprimer" data-id="${article.id}">
                            <i class="fa-solid fa-trash-can me-1"></i>Supprimer
                        </button>
                    </div>
                </div>
            </td>
            <td class="text-center">
                <div class="input-group input-group-sm mx-auto" style="width:110px;">
                    <button class="btn btn-outline-secondary bouton-diminuer" type="button" data-id="${article.id}">−</button>
                    <input type="text" class="form-control text-center border-secondary bg-white" value="${article.quantite}" readonly>
                    <button class="btn btn-outline-secondary bouton-augmenter" type="button" data-id="${article.id}">+</button>
                </div>
            </td>
            <td class="text-end px-4">
                <span class="fw-bold text-dark">${totalLigne.toFixed(2).replace('.', ',')} €</span>
            </td>`;
        corpsTableau.appendChild(ligne);
    });

    // Calcul TVA belge 21%
    const totalHT = totalTTC / 1.21;
    const montantTVA = totalTTC - totalHT;

    if (elmtSousTotal) elmtSousTotal.textContent = `${totalHT.toFixed(2).replace('.', ',')} €`;
    if (elmtTVA) elmtTVA.textContent = `${montantTVA.toFixed(2).replace('.', ',')} €`;
    if (elmtTotal) elmtTotal.textContent = `${totalTTC.toFixed(2).replace('.', ',')} €`;
}

/* Ajuste la quantité (+1 ou -1) et supprime si quantité = 0 */
function ajusterQuantite(idProduit, modification) {
    const index = panier.findIndex(a => a.id === idProduit);
    if (index === -1) return;

    panier[index].quantite += modification;
    if (panier[index].quantite <= 0) panier.splice(index, 1);

    sauvegarderEtActualiser();
}

/* Supprime un article du panier */
function supprimerArticle(idProduit) {
    panier = panier.filter(a => a.id !== idProduit);
    sauvegarderEtActualiser();
}

/* Vide entièrement le panier */
function viderPanier() {
    panier = [];
    sauvegarderEtActualiser();
}

/* Sauvegarde dans le LocalStorage et re-render l'affichage */
function sauvegarderEtActualiser() {
    localStorage.setItem("kraft_panier", JSON.stringify(panier));
    afficherPanier();
}

/* Simule la commande et affiche la modal de confirmation */
function simulerCommande() {
    const modalConfirmation = new bootstrap.Modal(document.getElementById("modal-confirmation"));
    modalConfirmation.show();
}

/* Finalise la commande depuis la modal */
function validerCommande() {
    viderPanier();
    const modal = bootstrap.Modal.getInstance(document.getElementById("modal-confirmation"));
    if (modal) modal.hide();
    // Affiche un message de succès
    const zone = document.getElementById("zone-panier");
    if (zone) {
        zone.innerHTML = `
            <div class="text-center py-5">
                <div class="mb-4" style="font-size:4rem;">✅</div>
                <h3 class="fw-bold text-success">Commande confirmée !</h3>
                <p class="text-muted mt-2">Merci pour votre commande. Vous recevrez une confirmation par email sous peu.</p>
                <a href="boutique.html" class="btn btn-primary mt-3">Retour à la boutique</a>
            </div>`;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    afficherPanier();

    // Délégation d'événements pour les boutons dynamiques
    const corpsTableau = document.getElementById("panier-table-body");
    if (corpsTableau) {
        corpsTableau.addEventListener("click", e => {
            const boutonAugmenter = e.target.closest(".bouton-augmenter");
            const boutonDiminuer = e.target.closest(".bouton-diminuer");
            const boutonSupprimer = e.target.closest(".bouton-supprimer");

            if (boutonAugmenter) ajusterQuantite(boutonAugmenter.dataset.id, 1);
            if (boutonDiminuer) ajusterQuantite(boutonDiminuer.dataset.id, -1);
            if (boutonSupprimer) supprimerArticle(boutonSupprimer.dataset.id);
        });
    }

    // Bouton "Vider le panier"
    const boutonVider = document.getElementById("bouton-vider");
    if (boutonVider) boutonVider.addEventListener("click", viderPanier);

    // Bouton "Acheter / Passer au paiement"
    const boutonAcheter = document.getElementById("bouton-acheter");
    if (boutonAcheter) boutonAcheter.addEventListener("click", simulerCommande);

    // Bouton "Confirmer" dans la modal
    const boutonConfirmer = document.getElementById("bouton-confirmer-commande");
    if (boutonConfirmer) boutonConfirmer.addEventListener("click", validerCommande);
});
