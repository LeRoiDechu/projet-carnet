import { lister, ajouter, rechercher, supprimer } from "./contacts.js";

const contacts = [{ nom: "Dupont", email: "dupont@gmail.com", tel: "0612345678" }];

// lister les contacts

console.log(lister(contacts));

const fontaine = { nom: "Fontaine", email: "fontaine@gmail.com", tel: "0617225359" };
const lebon = { nom: "Lebon", email: "lebon@gmail.com", tel: "0601453781" };

// ajouter un contact

const resultatAjouterFontaine = ajouter(contacts, fontaine);
if (resultatAjouterFontaine.ok) {
  console.log(resultatAjouterFontaine.message);
  console.log(resultatAjouterFontaine.contacts);
} else {
  console.log(resultatAjouterFontaine.message);
}

const resultatAjouterLebon = ajouter(contacts, lebon);
if (resultatAjouterLebon.ok) {
  console.log(resultatAjouterLebon.message);
  console.log(resultatAjouterLebon.contacts);
} else {
  console.log(resultatAjouterLebon.message);
}

// rechercher un contact 

const resultatRechercherDupont = rechercher(contacts, "DUPONT");
if (resultatRechercherDupont.ok) {
  console.log(resultatRechercherDupont.message);
  console.log(resultatRechercherDupont.contact);
} else {
  console.log(resultatRechercherDupont.message);
}

// supprimer un contact

const resultatSupprimerFontaine = supprimer(contacts, "fontaine@gmail.com");

if (!resultatSupprimerFontaine.ok) {
  console.log(resultatSupprimerFontaine.message);
} else {
  console.log(resultatSupprimerFontaine.message);
  console.log(resultatSupprimerFontaine.contacts);
}

