
// catch the categoriesContainer
const categoriesContainer = document.getElementById("categoriesContainer")
// catch the allTreesContainer
const allTreesContainer = document.getElementById("allTreesContainer");
// catch the loading spinner
const loadingSpinner = document.getElementById("loadingSpinner")
// catch the allTreesBtn
const allTreesBtn = document.getElementById("allTreesBtn")

// catch the product modal
const treeDetailsModal = document.getElementById("tree-details-modal")



// catch all the modal data by id 
const modalTitle = document.getElementById("modalTitle")
const modalImage = document.getElementById("modalImage")
const modalDescription = document.getElementById("modalDescription")
const modalCategory = document.getElementById("modalCategory")
const modalPrice = document.getElementById("modalPrice")



// common functions
// show loading
function showLoading(){
    loadingSpinner.classList.remove("hidden")
    loadingSpinner.classList.add("flex")
    // allTreesContainer.innerHTML = "";
}

// hide loading
function hideLoading(){
    loadingSpinner.classList.add("hidden")
    loadingSpinner.classList.remove("flex")
}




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
        btn.onclick = () => selectCategory(category.id, btn) 

        categoriesContainer.appendChild(btn)
    })
}

// selectCategory btn function
async function selectCategory(categoryId, btn){
    console.log(categoryId);
    console.log(btn);
    // showLoading()

    // catch all button first and remove style
    const allBtns = document.querySelectorAll("#categoriesContainer button, #allTreesBtn")
    allBtns.forEach(btn => {
        btn.classList.remove("btn-success")
        btn.classList.add("btn-outline")
    })

    // add the color on active btn
    btn.classList.add("btn-success")
    btn.classList.remove("btn-outline")

    // show the category based data
    const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    const data = await res.json()
    displayPlants(data.plants)

}

// allTrees btn function
allTreesBtn.addEventListener("click", () => {
    // catch all button first and remove style
    const allBtns = document.querySelectorAll("#categoriesContainer button, #allTreesBtn")
    allBtns.forEach(btn => {
        btn.classList.remove("btn-success")
        btn.classList.add("btn-outline")
    })

    // add the color on active btn
    allTreesBtn.classList.add("btn-success")
    allTreesBtn.classList.remove("btn-outline")
    loadPlants()
})




// Load Plants
async function loadPlants(){
    // loadingSpinner show
    showLoading()
    const res = await fetch ("https://openapi.programming-hero.com/api/plants")
    const data = await res.json();
    displayPlants(data.plants)
    // console.log(data);
    // loading spinner hide
    hideLoading()

}


// display plants
function displayPlants(plants){
        // first clear the alltrees Container 
        allTreesContainer.innerHTML = "";
    // loop the plants and show at the all trees
    plants.forEach(plant => {
        // console.log(plant);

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

    <h2 class="card-title cursor-pointer hover:text-blue-500" onclick="openTreeModals(${plant.id})">${plant.name}</h2>

    <p class="text-start line-clamp-2 flex-grow">
      ${plant.description}
    </p>

    <div class="card-actions justify-between mt-3">
      <div class="badge bg-green-200 text-green-600">${plant.category}</div>
      <div class="badge font-bold text-green-500">${plant.price}</div>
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


// load modal function
async function openTreeModals(treeId){
   console.log(treeId);
    const res = await fetch (`https://openapi.programming-hero.com/api/plant/${treeId}`)
    const data = await res.json()
    const plantDetails = data.plants;
    modalTitle.textContent = plantDetails.name
    modalImage.src = plantDetails.image
    modalDescription.textContent = plantDetails.description
    modalCategory.textContent = plantDetails.category
    modalPrice.textContent = plantDetails.price


   treeDetailsModal.showModal();
}




loadPlants()
loadCategories();