const input_ville=document.getElementById("ville")

   let error=document.getElementById("error")


      let laltitude=     JSON.parse(localStorage.getItem("laltitudes"));
      let longitude=     JSON.parse(localStorage.getItem("longitudes"));

  

input_ville.addEventListener("input",event=>{

  let input=input_ville.value

  if (input===""){error.classList.add("hidden")}

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${input}`)
  .then(resolve=>resolve.json())
  .then(data=>{
      
    console.log(data.results[0])

    let laltitudes=data.results[0].latitude
    let longitudes=data.results[0].longitude

     let laltitude=     JSON.parse(localStorage.getItem("laltitudes"));
      let longitude=     JSON.parse(localStorage.getItem("longitudes"));

    localStorage.setItem("laltitudes", JSON.stringify(laltitudes));
    localStorage.setItem("longitudes", JSON.stringify(longitudes));

     

    
    error.classList.add("hidden")



   
     

    meteo(laltitude,longitude)
  })
    .catch(err=>{
        
     
        error.innerText="Cette ville n’est pas disponible."
        error.classList.remove("hidden")
        if(input===""){
        error.classList.add("hidden")

        }
       

    })   

})




 function  meteo(laltitude,longitude){



  fetch(`https://api.open-meteo.com/v1/forecast?latitude=${laltitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,wind_speed_10m,rain`)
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
        else if (statu.rain>0){
          missage.innerText="Il pleut; prenez une parapluie."
        }

        else if(statu.temperature_2m>25){
          missage.innerText="Il fait chaud ; buvez de l'eau et restez à l'ombre."
        }
        else if (statu.temperature_2m<10){
          missage.innerText="Il fait froid ; couvrez-vous bien."
        }

        else  {

          missage.innerText="Pas de pluie aujourd'hui, le ciel est dégagé."

        }

        meteo_info.classList.remove("hidden")

      


  })
  .catch(err=>{console.log("not found")})


 }


  meteo(laltitude,longitude)

