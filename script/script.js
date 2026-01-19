// es 1

class User {
  constructor(__firstName, __lastName, __age, __location) {
    this.firstName = __firstName;
    this.lastName = __lastName;
    this.age = __age;
    this.location = __location;
  }
  confrontaEta(UtenteSecondo) {
    if (this.age > UtenteSecondo.age) {
      return "Primo Utente e piu grande";
    }
    if (this.age < UtenteSecondo.age) {
      return "Secondo Utente e piu grande";
    } else {
      return "I 2 Utenti hanno la stessa eta";
    }
  }
}

const utentePrimo = new User("Marco", "Rossi", 22, "Roma");
const utenteSecondo = new User("Paolo", "Bianchi", 40, "Roma");

console.log(utentePrimo.confrontaEta(utenteSecondo));


// es 2

class pets {
  constructor(nome, cognome) {
    this.nome = nome;
    this.cognome = cognome;

    this.species = ["cane", "gatto", "coniglio"];
    this.breed = {
      cane: ["Labrador", "Pitbull"],
      gatto: ["Siamese", "Maine Coon"],
      coniglio: ["Rex", "Polacco"]
    };
  }
}

let proprietari = [];

const nomeProprietario1 = document.querySelector("#nomeProprietario").value;
const cognomeProprietario1 = document.querySelector("#cognomeProprietario").value;
const nomeProprietario2 = document.querySelector("#nomeProprietario2").value;
const cognomeProprietario2 = document.querySelector("#cognomeProprietario2").value;

const Owner1 = new pets(nomeProprietario1, cognomeProprietario1);

const selezioneAnimale = document.querySelector("#animali");
const selezioneRazze = document.querySelector("#razze");
const invia = document.querySelector("#invia");


function attributesAnimali(animali, razze) {
  for (let i = 0; i < animali.length; i++) {
    const opzione = document.createElement("option");
    opzione.value = animali[i];
    opzione.textContent = animali[i];
    selezioneAnimale.appendChild(opzione);
  }

  selezioneRazze.innerHTML = "";
  const animaleSelezionato = selezioneAnimale.value;
  const razzeAnimale = razze[animaleSelezionato];
  for (let i = 0; i < razzeAnimale.length; i++) {
    const opzione = document.createElement("option");
    opzione.value = razzeAnimale[i];
    opzione.textContent = razzeAnimale[i];
    selezioneRazze.appendChild(opzione);
  }

  selezioneAnimale.addEventListener("change", function () {
    selezioneRazze.innerHTML = "";
    const animaleSelezionato = selezioneAnimale.value;
    const razzeAnimale = razze[animaleSelezionato];
    for (let i = 0; i < razzeAnimale.length; i++) {
      const opzione = document.createElement("option");
      opzione.value = razzeAnimale[i];
      opzione.textContent = razzeAnimale[i];
      selezioneRazze.appendChild(opzione);
    }
  });
}

attributesAnimali(Owner1.species, Owner1.breed);

invia.addEventListener("click", () => {
  proprietari.push(nomeProprietario1 + cognomeProprietario1);
  if (nomeProprietario2 && cognomeProprietario2) {
    if (proprietari.length === 1) {
      console.log(true);
    }
  }
});
