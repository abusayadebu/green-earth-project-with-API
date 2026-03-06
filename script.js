
// catch the categoriesContainer
const categoriesContainer = document.getElementById("categoriesContainer")
// catch the allTreesContainer
const allTreesContainer = document.getElementById("allTreesContainer");

// loadCategories
async function loadCategories(){
    // async await
    const res = await fetch("https://openapi.programming-hero.com/api/categories")
    const data = await res.json();
    // console.log(data);
    // loop at the data to show the btn
    data.categories.forEach(category=>{
        // console.log(category);
        const btn = document.createElement("button")
        btn.className = "btn btn-outline w-full"
        btn.innerText = category.category_name
        categoriesContainer.appendChild(btn)
    })
}


// Load Plants
async function loadPlants(){
    const res = await fetch ("https://openapi.programming-hero.com/api/plants")
    const data = await res.json();
    console.log(data);

    // loop the plants and show at the all trees
    data.plants.forEach(plant =>{
        console.log(plant);

        // create card first
        const card = document.createElement("div")
        card.innerHTML = `
<div class="card bg-base-100 shadow-sm p-2 flex flex-col h-full">

  <figure class="h-[150px] overflow-hidden">
    <img
      src="${plant.image}"
      alt="plant"
      class="h-full w-full object-cover"
    />
  </figure>

  <div class="card-body p-3 flex flex-col flex-grow">

    <h2 class="card-title">${plant.name}</h2>

    <p class="text-start flex-grow">
      ${plant.description}
    </p>

    <div class="card-actions justify-between mt-3">
      <div class="badge bg-green-200 text-green-600">${plant.category}</div>
      <div class="badge font-bold">${plant.price}</div>
    </div>

    <button class="btn bg-green-500 text-white w-full mt-auto rounded-full">
      Add To Cart
    </button>

  </div>

</div>
`;

        // append the card to the trees section
        allTreesContainer.appendChild(card)

    })
}

loadPlants()



loadCategories();