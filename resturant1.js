let ingredients;

if (localStorage.getItem("ingredients") == null) {

    ingredients = [
        { name: "Chicken Breast", unit: "kg", stock: 48, minStock: 10 },
        { name: "Tomatoes", unit: "kg", stock: 20, minStock: 5 },
        { name: "Lettuce", unit: "head", stock: 15, minStock: 3 },
        { name: "Flour", unit: "kg", stock: 100, minStock: 20 },
        { name: "Bugger", unit: "kg", stock: 1, minStock: 5 }
    ];

    localStorage.setItem("ingredients", JSON.stringify(ingredients));

} else {

    ingredients = JSON.parse(localStorage.getItem("ingredients"));

}

let editIndex = -1;

function displayIngredients() {

    let table = document.getElementById("stockList");

    table.innerHTML = "";

    for (let i = 0; i < ingredients.length; i++) {

        let status = "Good";

        if (ingredients[i].stock <= ingredients[i].minStock) {
            status = '<span class="low">Low Stock!</span>';
        }

        table.innerHTML += `
            <tr>
                <td>${ingredients[i].name}</td>
                <td>${ingredients[i].unit}</td>
                <td>${ingredients[i].stock}</td>
                <td>${ingredients[i].minStock}</td>
                <td>${status}</td>
                <td>
                    <button class="edit-btn" onclick="editIngredient(${i})">Edit</button>
                    <button class="delete-btn" onclick="deleteIngredient(${i})">Delete</button>
                </td>
            </tr>
        `;
    }

    updateSelect();
}

function addIngredient() {

    let name = document.getElementById("name").value;
    let unit = document.getElementById("unit").value;
    let stock = document.getElementById("stock").value;
    let minStock = document.getElementById("minStock").value;

    if (name == "" || unit == "" || stock == "" || minStock == "") {
        alert("Please fill all ingredient fields with valid numbers for stock.");
        return;
    }
    for (let i = 0; i < ingredients.length; i++) {

        if (ingredients[i].name.toLowerCase() == name.toLowerCase()) {

            alert("An Ingredient with this name already exists");
            return;
        }
    }


    let newIngredient = {
        name: name,
        unit: unit,
        stock: Number(stock),
        minStock: Number(minStock)
    };

    ingredients.push(newIngredient);

    localStorage.setItem("ingredients", JSON.stringify(ingredients));

    displayIngredients();

    clearForm();
}
function updateIngredient() {

    if (editIndex == -1) {
        alert("No ingredient selected for update.Please select an ingredient to edit.");
        return;
    }

    let name = document.getElementById("name").value;
    let unit = document.getElementById("unit").value;
    let stock = document.getElementById("stock").value;
    let minStock = document.getElementById("minStock").value;

    if (name == "" || unit == "" || stock == "" || minStock == "") {
        alert("Please fill all fields");
        return;
    }
    
    ingredients[editIndex] = {
        name: name,
        unit: unit,
        stock: Number(stock),
        minStock: Number(minStock)
    };

    localStorage.setItem("ingredients", JSON.stringify(ingredients));

    displayIngredients();

    clearForm();

    editIndex = -1;

}

function editIngredient(index) {

    document.getElementById("name").value = ingredients[index].name;
    document.getElementById("unit").value = ingredients[index].unit;
    document.getElementById("stock").value = ingredients[index].stock;
    document.getElementById("minStock").value = ingredients[index].minStock;

    editIndex = index;
}

function deleteIngredient(index) {

    let answer = confirm("Are you sure you want to delete this ingredient?");

    if (answer == true) {

        ingredients.splice(index, 1);

        localStorage.setItem("ingredients", JSON.stringify(ingredients));

        displayIngredients();

        clearForm();

        editIndex = -1;

    }
}

function updateSelect() {

    let select = document.getElementById("selectIngredient");

    select.innerHTML = "";

    for (let i = 0; i < ingredients.length; i++) {

        select.innerHTML += `
            <option value="${i}">
                ${ingredients[i].name} (${ingredients[i].unit})
            </option>
        `;
    }
}
function increaseStock() {

    let index = document.getElementById("selectIngredient").value;
    let quantity = document.getElementById("quantity").value;

    if (index == "" || quantity == "") {
        alert("Please select an ingredient and enter a valid quantity");
        return;
    }

    if (Number(quantity) <= 0) {
        alert("Please enter a valid quantity");
        return;
    }

    ingredients[index].stock += Number(quantity);

    localStorage.setItem("ingredients", JSON.stringify(ingredients));

    displayIngredients();

    document.getElementById("selectIngredient").value = "0";

}
function decreaseStock() {

    let index = document.getElementById("selectIngredient").value;
    let quantity = document.getElementById("quantity").value;

    if (index == "" || quantity == "") {
        alert("Please select an ingredient and enter a valid quantity");
        return;
    }

    if (Number(quantity) <= 0) {
        alert("Please enter a valid quantity");
        return;
    }

    if (Number(quantity) > ingredients[index].stock) {
        alert("Cannot decrease stock below zero.");
        return;
    }

    ingredients[index].stock -= Number(quantity);

    localStorage.setItem("ingredients", JSON.stringify(ingredients));

    displayIngredients();

    document.getElementById("selectIngredient").value = "0";

}

function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("unit").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("minStock").value = "";

}
displayIngredients();