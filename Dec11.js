
function connect() {

    var searchTerm = document.getElementById("searchBox").value;

    if (searchTerm == "") {
        alert("Please enter a meal name!");
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    document.getElementById("displayArea").innerHTML = "";
    document.getElementById("messageArea").innerHTML = "";
    document.getElementById("showAllButton").style.display = "none";

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));

}



function display(data) {

    var oldContent = document.getElementById("displayArea");

    oldContent.innerHTML = "";

    if (data.meals == null) {
        document.getElementById("messageArea").innerHTML = "No meals found!";
        return;
    }

    var mealCount = parseInt(document.getElementById("mealCount").value);

    if (isNaN(mealCount) || mealCount < 1) {
        document.getElementById("messageArea").innerHTML = "Please enter a valid number!";
        return;
    }

    if (mealCount > data.meals.length) {
        mealCount = data.meals.length;
    }

    for (var i = 0; i < mealCount; i++) {

        var newDiv = document.createElement("div");

        newDiv.innerHTML = `
            <h3>${data.meals[i].strMeal}</h3>
            <img src="${data.meals[i].strMealThumb}" width="200">
        `;

        oldContent.appendChild(newDiv);

    }

}
