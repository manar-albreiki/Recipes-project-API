let row = document.querySelector("#row")
let select = document.querySelector("select")
let cartona = ''



async function callApi(meal) {
    // CALL API AND WAIT FOR RESPONCE
    let result = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${meal}`)

    // TRANSLATE RESPONSE 
    let data = await result.json()

    // CHOOSE THE REQUIRED PROPERTY IN THE OBJECT
    let meals = data.recipes

    cartona = ''   //  حتى يمسح النتائج السابقة

    // PREPARE  CONTENT IN JS
    for (let i = 0; i < meals.length; i++) {

        cartona += `
      
      
            <div class="card col-sm-10 col-md-5 col-lg-4 col-xl-3 col-xxl-3" ">
                <img src="${meals[i].image_url}" class="card-img-top" alt="...">
                <div class="card-body">
              
                 <p><b>Title:</b>${meals[i].title}</p>
                 <p><b>Recipe Id:</b>${meals[i].recipe_id}</p>
                 <p><b>puplisher:</b>${meals[i].publisher}</p>
                 <p><b>Social Rank:</b>${meals[i].social_rank}</p>
                    
                </div>
            </div>`

    }

    //DISPLAY CONTENT IN HTML
    row.innerHTML = cartona


}
// عند تغيير الاختيار
select.addEventListener("change", function () {

    let meal = select.value  
    callApi(meal)

})

callApi("pomegranate")

let colors = {
    pomegranate: "#b11226",   
    quince: "#e0c341",       
    raspberry: "#c2185b",     
    strawberry: "#e63946",  
    watermelon: "#2ecc71",   
    pizza: "#d35400",        
    duck: "#8b4513",          
    rendang: "#7f2a14",      
    ham: "#f28b82",          
    bacon: "#b5651d",        
    pepperoni: "#a4161a",    
    croissant: "#d4a373",    
    sushi: "#ff6f61"          
}
select.addEventListener("change", function () {

    let meal = select.value
    callApi(meal)

    document.body.style.backgroundColor = colors[meal]

})

// 1. request went from front
// 2. request arrive to back end
// 3. backend check if the request valid
// 4. backend send response
// 5. frontend recive response


