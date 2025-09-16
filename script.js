const produits = [
  { nom: "Bracelet artisanal", prix: 15000, image: "bracelet.jpg" },
  { nom: "Panier en osier", prix: 25000, image: "panier.jpg" },
  { nom: "Tapis tissé", prix: 40000, image: "tapis.jpg" },
  { nom: "Collier en perles", prix: 18000, image: "collier.jpg" },
  { nom: "Sculpture en bois", prix: 60000, image: "sculpture.jpg" },
  { nom: "Poterie décorative", prix: 35000, image: "poterie.jpg" },
  { nom: "Sac en raphia", prix: 28000, image: "sac.jpg" },
  { nom: "Chapeau de paille", prix: 12000, image: "chapeau.jpg" },
  { nom: "Lampe artisanale", prix: 75000, image: "lampe.jpg" },
  { nom: "Coffret en bambou", prix: 22000, image: "coffret.jpg" },
  { nom: "Table basse bois massif", prix: 150000, image: "table.jpg" },
  { nom: "Masque traditionnel", prix: 50000, image: "masque.jpg" },
  { nom: "Panière à fruits", prix: 20000, image: "paniere.jpg" },
  { nom: "Statue en pierre", prix: 80000, image: "statue.jpg" },
  { nom: "Vase peint à la main", prix: 45000, image: "vase.jpg" },
  { nom: "Boîte à bijoux en bois", prix: 30000, image: "boite.jpg" },
  { nom: "Éventail en raphia", prix: 10000, image: "eventail.jpg" },
  { nom: "Chaise artisanale", prix: 120000, image: "chaise.jpg" },
  { nom: "Natte tressée", prix: 35000, image: "natte.jpg" },
  { nom: "Tambour traditionnel", prix: 90000, image: "tambour.jpg" },
  { nom: "Ocarina en terre cuite", prix: 15000, image: "ocarina.jpg" },
  { nom: "Assiette décorative", prix: 28000, image: "assiette.jpg" },
  { nom: "Coussin brodé", prix: 18000, image: "coussin.jpg" },
  { nom: "Décoration murale", prix: 40000, image: "murale.jpg" },
  { nom: "Carafe artisanale", prix: 32000, image: "carafe.jpg" },
  { nom: "Lit en bois sculpté", prix: 350000, image: "lit.jpg" },
  { nom: "Horloge murale bois", prix: 65000, image: "horloge.jpg" },
  { nom: "Banc artisanal", prix: 110000, image: "banc.jpg" },
  { nom: "Panier à linge", prix: 30000, image: "linge.jpg" },
  { nom: "Tapis mural", prix: 55000, image: "mural.jpg" }
];

function afficherProduits() {
  const catalogue = document.getElementById("catalogue");

  produits.forEach(produit => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${produit.image}" alt="${produit.nom}">
      <h3>${produit.nom}</h3>
      <p>${produit.prix} Ar</p>
      <button>Ajouter au panier</button>
    `;

    catalogue.appendChild(card);
  });
}

afficherProduits();
