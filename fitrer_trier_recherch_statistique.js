const reference = document.getElementById("reference");
const quantite = document.getElementById("quantite");
const capital = document.getElementById("capital");

// reference clacule


function Referencecalcule(plantes) {

   let plantdequantitysuperiera0 = plantes.filter(plante=>plante.quantity>0);

  let somme = plantdequantitysuperiera0.reduce((acc) => acc + 1, 0);

  const referencevalue = document.createElement("h1");

  const referencetext = document.createElement("p");

  referencetext.classList = "font-bold text-xl text-green-700";
  referencetext.textContent = "Nombre total de références:";

  referencevalue.classList = "font-bold text-2xl text-green-700";
  referencevalue.textContent = `${somme} références`;
  reference.append(referencetext, referencevalue);
  
  
}

//prix et quantite calcule

function quantiteprixcalcule(plantes) {
  let result = plantes.reduce((acc, plante) => acc + plante.quantity, 0);
  const quantitevlaue = document.createElement("h1");
  

  const quantitetext = document.createElement("p");
  quantitetext.classList = "font-bold text-xl text-green-700";
  quantitetext.textContent = "Quantité en stock:";

  quantitevlaue.classList = "font-bold text-2xl text-green-700";
  quantitevlaue.textContent = `${result} plante`;
  quantite.append(quantitetext, quantitevlaue);

  let price=plantes.reduce((acc, plante) => acc + plante.quantity*plante.price, 0);

  const capitalvalue = document.createElement("h1");

  const capitaltext = document.createElement("p");
  capitaltext.classList = "font-bold text-xl text-green-700";
  capitaltext.textContent = "Valeur financière totale:";

  capitalvalue.classList = "font-bold text-2xl text-green-700";
  capitalvalue.textContent = `${price} DH`;
  capital.append(capitaltext, capitalvalue);

 
}

// filtrage

const filtrerslecter = document.getElementById("filtrer");

function filtrage(plantes) {
  filtrerslecter.addEventListener("change", (event) => {
  

    let filterinput = event.target.value;

    let result = plantes.filter(
      (plante) => plante.category.toLowerCase() === filterinput.toLowerCase(),
    );

    plantes_continer.innerHTML = "";
    affichagedepalntes(result);
    trier(result);

    if (result.length == 0) {
      plantes_continer.innerHTML = "";
      affichagedepalntes(plantes);
    }
  });
 
}

//recherche


let recherche_input = document.getElementById("recherche");

function recherche(plantes) {
  recherche_input.addEventListener("input", (event) => {
    let tape = recherche_input.value;

    let result = plantes.filter((plante) =>
      plante.name.toLowerCase().includes(tape.toLowerCase()),
    );

    plantes_continer.innerHTML = "";
    affichagedepalntes(result);
 
      
     if (!result.length) {
       nothing.classList.remove("hidden");
       

     
      }
      else{
         nothing.classList.add("hidden");
      }
    
  });
}

//triage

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
