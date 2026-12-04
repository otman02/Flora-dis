let modifierplant = document.getElementById("modifierplant");

function suprimermodifierplanet(plantes) {
  plantes_continer.addEventListener("click", (event) => {
    let Target = event.target;

    if (Target.closest(".suprimer")) {
      suprimer(Target, plantes);
    } else if (Target.closest(".modifier")) {
      modifierplant.classList.remove("hidden");
      button_ajouter.classList.add("hidden");

      modification(Target, plantes);
    }
  });
}

function suprimer(Target, plantes) {
  let ID = Target.closest(".suprimer").dataset.id;

  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    showCancelButton: true,
    confirmButtonColor: "#0f7021",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    console.log(result);

    if (!result.isConfirmed) {
      return;
    }

    let index = plantes.findIndex((plante) => plante.id === ID);

      plantes.splice(index, 1);
      localStorage.setItem("plantes", JSON.stringify(plantes));


    affichagedepalntes(plantes);
    reference.innerHTML = "";
    quantite.innerHTML = "";
    capital.innerHTML = "";
    quantiteprixcalcule(plantes);
    Referencecalcule(plantes);

    Swal.fire({
      title: "la plant a été supprimée.",
      icon: "success",
    });
  });

}

function modification(Target, plantes) {
  let ID = Target.closest(".modifier").dataset.id;

  let plant = plantes.find((plante) => plante.id === ID);

  formafichage.classList.remove("hidden");

  form.nom.value = plant.name;
  form.nomsientifique.value = plant.scientificName;
  form.input_categorie.value = plant.category;
  form.expo.value = plant.exposition;
  form.watering.value = plant.watering;
  form.quantite.value = plant.quantity;
  form.prix.value = plant.price;
  form.image.value = plant.image;

  modifierplant.onclick= (event) => {
    event.preventDefault();
    if (!validation(form)) {
      return;
    }

    plant.name = form.nom.value;
    plant.scientificName = form.nomsientifique.value;
    plant.category = form.input_categorie.value;
    plant.exposition = form.expo.value;
    plant.watering = form.watering.value;
    plant.quantity = Number(form.quantite.value);
    plant.price = Number(form.prix.value);
    plant.image = form.image.value;

    localStorage.setItem("plantes", JSON.stringify(plantes));

    formafichage.classList.add("hidden");

    affichagedepalntes(plantes);
    reference.innerHTML = "";
    quantite.innerHTML = "";
    capital.innerHTML = "";
    quantiteprixcalcule(plantes);
    Referencecalcule(plantes);
    form.reset();

    Swal.fire({
      title: "la plant a été modifier.",
      icon: "success",
    });
  };

  
}
