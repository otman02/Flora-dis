const ajoute = document.getElementById("ajoute");
const formafichage = document.getElementById("ajoute-plante");
const annulerbutton = document.getElementById("annuler");
const button_ajouter = document.getElementById("button-ajouter");

ajoute.addEventListener("click", (event) => {
  formafichage.classList.remove("hidden");

  button_ajouter.classList.remove("hidden")
  modifierplant.classList.add("hidden")

});

annulerbutton.addEventListener("click", (event) => {
  event.preventDefault();
  formafichage.classList.add("hidden");
  form.reset()
});

const form = document.forms["form-ajoute"];

function validation(form) {
  let valid = true;
  let validatertname = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\- ]{1,59}$/
  let validerscname=/^[A-Z][a-z]+(?: [a-z-]+){0,3}$/;
  let validaternumber = /^(?!0+(?:\.0+)?$)\d{1,5}(?:\.\d{1,2})?$/;
  let validquntite=/^\d{1,5}$/;


  if (validatertname.test(form.nom.value)) {
  } else {
    
    valid = false;
    form.nom.value = "";
    alert("nom invalide");
  }
  if (validerscname.test(form.nomsientifique.value)) {
  } else {
    valid = false;
    form.nomsientifique.value = "";
    alert("sientifiquename invalide");
  }
  if (validaternumber.test(form.prix.value)) {
  } else {
    valid = false;
    form.prix.value = "";
    alert("prix invalide");
  }

  if (validquntite.test(form.quantite.value)) {
  } else {
    valid = false;
    form.quantite.value = "";
    alert("quantite invalide");
  }

 
return valid;
  
}

function ajouter(plantes) {
  button_ajouter.addEventListener("click", (event) => {
    event.preventDefault();

    if (!validation(form)) {
      return;
    }

    let newobject = {
      id: "plt-" + Date.now(),
      name: form.nom.value,
      scientificName: form.nomsientifique.value,
      category: form.input_categorie.value,
      exposition: form.expo.value,
      watering: form.watering.value,
      quantity: Number(form.quantite.value),
      price: Number(form.prix.value),
      image: form.image.value,
    };
    plantes.push(newobject);
     localStorage.setItem("plantes", JSON.stringify(plantes));
    affichagedepalntes(plantes);
    form.reset();
    
      reference.innerHTML=""
      quantite.innerHTML=""
      capital.innerHTML=""
      quantiteprixcalcule(plantes)
      Referencecalcule(plantes)

    formafichage.classList.add("hidden");

      Swal.fire({
      title: "la plant a été ajouter.",
      icon: "success",
    });
  });

  
}



