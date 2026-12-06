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
    form.nom.classList.remove("bg-red-200")
    
  } else {
   
   
    valid = false;
    form.nom.value = "";
    alert("nom invalide");
    form.nom.classList.add("bg-red-200")
  }

  if (validerscname.test(form.nomsientifique.value)) {
    form.nomsientifique.classList.remove("bg-red-200")
  }
   else {
    valid = false;
    form.nomsientifique.value = "";
    alert("sientifiquename invalide");
    form.nomsientifique.classList.add("bg-red-200")
  }

  if (validaternumber.test(form.prix.value)) {
    form.prix.classList.remove("bg-red-200")
  }
   else {
    valid = false;
    form.prix.value = "";
    alert("prix invalide");
    form.prix.classList.add("bg-red-200")
  }

  if (validquntite.test(form.quantite.value)) {
    form.quantite.classList.remove("bg-red-200")
  } 
  else {
    valid = false;
    form.quantite.value = "";
    alert("quantite invalide");
    form.quantite.classList.remove("bg-red-200")
  }

 
return valid;
  
}

function ajouter(plantes) {
  button_ajouter.addEventListener("click", (event) => {
    event.preventDefault();

    if (!validation(form)) {
      return;
    }
    let photo;
    if (form.image.value===""){
      photo="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80"
    }
    else{
      photo=form.image.value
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
      image: photo
    };
    plantes.unshift(newobject);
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



