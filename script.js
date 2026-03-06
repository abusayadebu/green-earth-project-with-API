
// catch the categoriesContainer
const categoriesContainer = document.getElementById("categoriesContainer")

// loadCategories
async function loadCategories(){
    // async await
    const res = await fetch("https://openapi.programming-hero.com/api/categories")
    const data = await res.json();
    console.log(data);
    // loop at the data to show the btn
    data.categories.forEach(category=>{
        console.log(category);
        const btn = document.createElement("button")
        btn.className = "btn btn-outline w-full"
        btn.innerText = category.category_name
        categoriesContainer.appendChild(btn)
    })
}

loadCategories();