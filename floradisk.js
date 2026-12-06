const plantes_continer = document.getElementById("plantes_continer");

const nothing = document.getElementById("nothing");

const stateis = document.getElementById("stateis");

function spinner() {
  plantes_continer.innerHTML = `<div class="col-span-full flex justify-center items-center py-20" >
      <div class="w-12 h-12 border-4 border-gray-300 border-t-[#4F8F6F] rounded-full animate-spin"></div>
    </div>
  `;
}

let plantees;

async function plante() {
  spinner();
  await new Promise((resolve) => setTimeout(resolve, 400));

  try {
    let plantes = JSON.parse(localStorage.getItem("plantes"));
    if (!plantes) {
      const data = await fetch("./plantes.json");
      let plantesobject = await data.json();
      plantes = plantesobject.plants;
      localStorage.setItem("plantes", JSON.stringify(plantes));
    }

    affichagedepalntes(plantes);
    Referencecalcule(plantes);
    quantiteprixcalcule(plantes);
    filtrage(plantes);
    recherche(plantes);
    trier(plantes);
    ajouter(plantes);
    suprimermodifierplanet(plantes);

    console.log(plantes);
  } catch (err) {
    nothing.classList.remove("hidden");

    const nothingstatrefrence = document.getElementById("nothingstatrefrence");
    nothingstatrefrence.classList.remove("hidden");
    const nothingstatquantite = document.getElementById("nothingstatquantite");
    nothingstatquantite.classList.remove("hidden");
    const nothingstatcapita = document.getElementById("nothingstatcapita");
    nothingstatcapita.classList.remove("hidden");
  }
}
plante();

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

const menue = document.getElementById("menue")
const sidebar = document.getElementById("sidebar")
const closeside =document.getElementById("closeside")

menue.addEventListener("click", event=>{
  sidebar.classList.remove("hidden")
  sidebar.classList.add("flex")
})

closeside.addEventListener("click",event=>{

  sidebar.classList.add("hidden")
  sidebar.classList.remove("flex")
})

closeside.addEventListener("click", () => {
  sidebar.classList.add("hidden");
  sidebar.classList.remove("flex");
});