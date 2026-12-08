// lister les contacts

export const lister = (contacts) => [...contacts];

// ajouter un contact

export const ajouter = (contacts, { nom, email, tel }) => {
  if (!email.includes("@")) {
    return { ok: false, message: "Erreur : l'adresse email est invalide" };
  }
  if (contacts.some((contact) => contact.email === email)) {
    return { ok: false, message: "Erreur : l'adresse email est déjà utilisée" };
  }
  contacts.push({ nom, email, tel });
  return { ok : true, contacts, message: "Contact ajouté :"};
};

// rechercher un contact

export const rechercher = (contacts, nom) => {
  const contact = contacts.find((c) => c.nom.toLowerCase() === nom.toLowerCase());

  if (!contact) {
    return { ok: false, message: "Aucun contact avec ce nom" };
  }
  return { ok: true, contact, message: "Contact trouvé :" };
};

// supprimer un contact

export const supprimer = (contacts, emailTape) => {
  const position = contacts.findIndex(({ email }) => email === emailTape);

  if (position === -1) {
    return { ok: false, message: "Cet email n'est pas enregistré" };
  }

  contacts.splice(position, 1);
  return { ok: true, contacts, message: "Contact supprimé :" };
};