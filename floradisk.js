async function plante() {
  const data = await fetch("./plantes.json");
  let plantesobject = await data.json();
  let plantes = plantesobject.plants;
  affichagedepalntes(plantes);
  Referencecalcule(plantes);
  quantiteprixcalcule(plantes);
  filtrage(plantes);
  recherche(plantes);
  trier(plantes);
  ajouter(plantes);
  suprimermodifierplanet(plantes)

  console.log(plantes);
}

plante();

const plantes_continer = document.getElementById("plantes_continer");

function affichagedepalntes(plantes) {
  plantes_continer.innerHTML = "";
  plantes.forEach((plante) => {
    plantes_continer.innerHTML += `<article class="flex flex-col overflow-hidden   border-2 gap-5 rounded-xl  bg-white " >
                    <img src=${plante.image} alt="menthe"  class="h-48 w-full object-cover">
                    <div class="flex justify-between items-center px-4"><h1 class="text-2xl font-bold ">${plante.name}</h1><i class="fa-solid fa-circle ${plante.quantity <= 5 ? "text-red-600" : "text-white"} text-3xl"></i></div>
                   <div class="flex justify-between items-center px-4"> <h1  class="text-xl font-bold " >${plante.category}</h1> <p class="font-bold">${plante.scientificName} </p></div>
                   <div class="flex justify-between items-center px-4"><h2 class="font-bold text-3xl ">${plante.quantity} unite</h2> <p class="font-bold">${plante.price} DH</p></div> 

                    <div class="flex justify-around pb-4">
                        <button class="w-20 h-10 bg-[#4E8F6F] rounded-md font-bold modifier " data-id="${plante.id}" >modifier</button>
                        <button class="w-20 h-10 bg-[#B94A48] rounded-md font-bold suprimer " data-id="${plante.id}">suprimer</button>
                    </div>
                   </article>`;
  });
}

const reference = document.getElementById("reference");
const quantite = document.getElementById("quantite");
const capital = document.getElementById("capital");

function Referencecalcule(plantes) {
  let somme = plantes.reduce((acc) => acc + 1, 0);

  const referencevalue = document.createElement("h1");

    const referencetext= document.createElement("p")

    referencetext.classList="font-bold text-xl text-green-700"
    referencetext.textContent="Nombre total de références:"


  referencevalue.classList = "font-bold text-2xl text-green-700";
  referencevalue.textContent = `${somme} références`;
  reference.append(referencetext,referencevalue);
}

function quantiteprixcalcule(plantes) {
  let result = plantes.reduce((acc, plante) => acc + plante.quantity, 0);
  const quantitevlaue = document.createElement("h1");

  const quantitetext=document.createElement("p")
  quantitetext.classList="font-bold text-xl text-green-700"
  quantitetext.textContent="Quantité en stock:"


  quantitevlaue.classList = "font-bold text-2xl text-green-700";
  quantitevlaue.textContent = `${result} plante`;
  quantite.append(quantitetext,quantitevlaue);

  const capitalvalue = document.createElement("h1");

  const capitaltext=document.createElement("p")
  capitaltext.classList="font-bold text-xl text-green-700"
  capitaltext.textContent="Valeur financière totale:"


  capitalvalue.classList = "font-bold text-2xl text-green-700";
  capitalvalue.textContent = `${result * plantes.length} DH`;
  capital.append(capitaltext,capitalvalue);
}

const filtrerslecter = document.getElementById("filtrer");

function filtrage(plantes) {
  filtrerslecter.addEventListener("change", (event) => {
    console.log(event.target.value);

    let filterinput = event.target.value;

    let result = plantes.filter(
      (plante) => plante.category.toLowerCase() === filterinput.toLowerCase(),
    );

    plantes_continer.innerHTML = "";
    affichagedepalntes(result);
    trier(result)

    if (result.length == 0) {
      plantes_continer.innerHTML = "";
      affichagedepalntes(plantes);
    }
  });
}

let recherche_input = document.getElementById("recherche");

function recherche(plantes) {
  recherche_input.addEventListener("input", (event) => {
    let tape = recherche_input.value;

    let result = plantes.filter((plante) =>
      plante.name.toLowerCase().includes(tape.toLowerCase()),
    );

    plantes_continer.innerHTML = "";
    affichagedepalntes(result);
  });
}

const trieslect = document.getElementById("tri");

function trier(plantes) {
  trieslect.addEventListener("change", (event) => {
    let trinput = event.target.value;

    if (trinput === "A-Z") {
      plantes.sort((first, last) => first.name.localeCompare(last.name));
    } else if (trinput === "Z-A") {
      plantes.sort((first, last) => last.name.localeCompare(first.name));
    } else if (trinput === "prix-croissant") {
      plantes.sort((first, last) => first.price - last.price);
    } else if (trinput === "prix-decroissant") {
      plantes.sort((first, last) => last.price - first.price);
    } else if (trinput === "quantite-croissant") {
      plantes.sort((first, last) => first.quantity - last.quantity);
    } else if (trinput === "quantite-decroissant") {
      plantes.sort((first, last) => last.quantity - first.quantity);
    }

    plantes_continer.innerHTML = "";
    affichagedepalntes(plantes);
  });
}

const ajoute = document.getElementById("ajoute");
const formafichage = document.getElementById("ajoute-plante");
const annulerbutton = document.getElementById("annuler");
const button_ajouter = document.getElementById("button-ajouter");

ajoute.addEventListener("click", (event) => {
  formafichage.classList.remove("hidden");
});

annulerbutton.addEventListener("click", (event) => {
  event.preventDefault();
  formafichage.classList.add("hidden");
});

const form = document.forms["form-ajoute"];

function validation(form) {
  let valid = true;
  let validatertext = /^[A-Za-zÀ-ÿ]+(?:[ '-][A-Za-zÀ-ÿ]+){0,3}$/;
  let validaternumber = /^[1-9]+([.,][1-9]+)?$/;

  if (validatertext.test(form.nom.value)) {
  } else {
    valid = false;
    form.nom.value = "";
    alert("nom invalide");
  }
  if (validatertext.test(form.nomsientifique.value)) {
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

  if (validaternumber.test(form.quantite.value)) {
  } else {
    valid = false;
    form.quantite.value = "";
    alert("quantite invalide");
  }

  if (validatertext.test(form.expo.value)) {
  } else {
    valid = false;
    form.expo.value = "";
    alert("exposition invalide");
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
    console.log(plantes);
    affichagedepalntes(plantes);
    form.reset();
    
      reference.innerHTML=""
      quantite.innerHTML=""
      capital.innerHTML=""
      quantiteprixcalcule(plantes)
      Referencecalcule(plantes)

    formafichage.classList.add("hidden");
  });
}

let modifierplant=document.getElementById("modifierplant")

function suprimermodifierplanet(plantes){

  plantes_continer.addEventListener("click",event=>{
    let Target= event.target

      if(Target.closest(".suprimer")){

        suprimer(Target,plantes)
      }

      else if (Target.closest(".modifier")){

       modifierplant.classList.remove("hidden")
       button_ajouter.classList.add("hidden")

        modification(Target,plantes)
      }
    })
 
  }


function suprimer(Target,plantes){

  let ID = Target.closest(".suprimer").dataset.id

  if (!confirm("Êtes-vous sûr de vouloir supprimer ?")){return}

      let index = plantes.findIndex(plante=>plante.id===ID)

      plantes.splice(index,1)

      affichagedepalntes(plantes)
      reference.innerHTML=""
      quantite.innerHTML=""
      capital.innerHTML=""
      quantiteprixcalcule(plantes)
      Referencecalcule(plantes)
 
     }

function modification(Target,plantes){

   let ID = Target.closest(".modifier").dataset.id

    let plant = plantes.find(plante=>plante.id===ID)

   formafichage.classList.remove("hidden");

      form.nom.value=plant.name
      form.nomsientifique.value=plant.scientificName
      form.input_categorie.value=plant.category
      form.expo.value=plant.exposition
      form.watering.value=plant.watering
      form.quantite.value=plant.quantity
      form.prix.value=plant.price
      form.image.value=plant.image


      modifierplant.addEventListener("click",event=>{

        event.preventDefault()
        if (!validation(form)){return}

      plant.name=form.nom.value
      plant.scientificName=form.nomsientifique.value
      plant.category=form.input_categorie.value
      plant.exposition=form.expo.value
      plant.watering=form.watering.value
      plant.quantity=Number(form.quantite.value)
      plant.price=Number(form.prix.value)
      plant.image=form.image.value
        
       formafichage.classList.add("hidden");

      
      affichagedepalntes(plantes)
      reference.innerHTML=""
      quantite.innerHTML=""
      capital.innerHTML=""
      quantiteprixcalcule(plantes)
      Referencecalcule(plantes)

      })

}   
///////////////////////////meteo
const input_ville=document.getElementById("ville")


input_ville.addEventListener("input",event=>{

  let input=input_ville.value

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${input}`)
  .then(resolve=>resolve.json())
  .then(data=>{
      
    console.log(data.results[0])

    let laltitudes=data.results[0].latitude
    let longitudes=data.results[0].longitude

    meteo(laltitudes,longitudes)
  })
    .catch(err=>{console.log(err)})   

})


 function meteo(laltitudes,longitudes){

  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${laltitudes}&longitude=${longitudes}&hourly=temperature_2m&current=temperature_2m,wind_speed_10m,rain`)
  .then(resolve=>resolve.json())
  .then(data=>{
    let statu=data.current
  console.log(statu)
    const tempertaeur=document.getElementById("temperateur")
    const wind =document.getElementById("wind")
    const rain= document.getElementById("rain")
    const missage=document.getElementById("missage")

      tempertaeur.innerText=`${statu.temperature_2m}°`

      const icon=document.createElement("i")
      icon.classList="fa-solid fa-wind"
      wind.innerText=`${statu.wind_speed_10m} km/h`
      wind.appendChild(icon)

        const icon2=document.createElement("i")
        icon2.classList="fa-solid fa-cloud-rain"
        rain.innerText=`${statu.rain}mm`
        rain.appendChild(icon2)

       

         if(statu.wind_speed_10m>40){

          missage.innerText="Vent fort ; soyez prudents à l'extérieur."

        }

        else if(statu.temperature_2m>25){
          missage.innerText="Il fait chaud ; buvez de l'eau et restez à l'ombre."
        }

        else if (statu.rain==0){

          missage.innerText="Pas de pluie aujourd'hui, le ciel est dégagé."

        }


  })


 }













 












    


