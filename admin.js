
// ======================================
// ADMIN LANGUAGE SETTINGS
// ======================================

function changeAdminLanguage(language) {

    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-am]").forEach(function(element) {
        element.textContent = element.getAttribute("data-" + language);
    });

    document.querySelectorAll("[data-en-placeholder][data-am-placeholder]").forEach(function(element) {
        element.placeholder = element.getAttribute("data-" + language + "-placeholder");
    });

    renderSavedCars();
}


// ======================================
// LOAD SAVED CARS
// ======================================

const addCarForm = document.getElementById("addCarForm");
const carsTable = document.querySelector("#cars .cars-table tbody");
const carFormMessage = document.getElementById("carFormMessage");

let savedCars = [];

try {
    const storedCars = JSON.parse(localStorage.getItem("habeshaCars"));

    if (Array.isArray(storedCars)) {
        savedCars = storedCars;
    }
} catch (error) {
    savedCars = [];
}


// ======================================
// RESTORE ORIGINAL 11 CARS
// ======================================

const originalCars = [
    { name: "Mercedes-Benz C-Class", year: "2022", category: "modern", price: "", mileage: "" },
    { name: "Toyota Camry", year: "2021", category: "modern", price: "", mileage: "" },
    { name: "Chevrolet Camaro", year: "2023", category: "modern", price: "", mileage: "" },
    { name: "Toyota Corolla", year: "2022", category: "modern", price: "", mileage: "" },
    { name: "Toyota Land Cruiser", year: "2023", category: "modern", price: "", mileage: "" },
    { name: "Toyota RAV4", year: "2022", category: "modern", price: "", mileage: "" },
    { name: "Hyundai Tucson", year: "2023", category: "modern", price: "", mileage: "" },
    { name: "BMW 3 Series", year: "2022", category: "modern", price: "", mileage: "" },
    { name: "Kia Sportage", year: "2023", category: "modern", price: "", mileage: "" },
    { name: "Toyota Land Cruiser", year: "2005", category: "old", price: "", mileage: "" },
    { name: "Mercedes-Benz E-Class", year: "2005", category: "old", price: "", mileage: "" }
];

originalCars.forEach(function(originalCar) {

    const alreadyExists = savedCars.some(function(car) {
        return car.name === originalCar.name &&
               String(car.year) === String(originalCar.year);
    });

    if (!alreadyExists) {
        savedCars.push(originalCar);
    }

});

localStorage.setItem("habeshaCars", JSON.stringify(savedCars));


// ======================================
// DISPLAY ONE CAR
// ======================================

function displayCar(car, index) {

    const newRow = document.createElement("tr");

    const values = [
        car.name || "Not set",
        car.year || "Not set",
        car.price ? car.price + " ETB" : "Not set",
        car.mileage || "Not set",
        car.category === "modern" ? "Modern Model" : "Old Model",
        "Available"
    ];

    // Create the six information columns
    values.forEach(function(value) {

        const cell = document.createElement("td");
        cell.textContent = value;
        newRow.appendChild(cell);

    });


    // ======================================
    // ACTION COLUMN
    // ======================================

    const actionCell = document.createElement("td");

    // EDIT BUTTON
    const editButton = document.createElement("button");

    editButton.textContent =
        document.documentElement.lang === "am" ? "አስተካክል" : "Edit";

    editButton.style.background = "#d69e36";
    editButton.style.color = "white";
    editButton.style.border = "none";
    editButton.style.padding = "8px 14px";
    editButton.style.borderRadius = "5px";
    editButton.style.cursor = "pointer";
    editButton.style.marginRight = "5px";

    editButton.addEventListener("click", function() {

        const amharic = document.documentElement.lang === "am";

        const newName = prompt(
            amharic ? "የመኪና ስም ያስተካክሉ:" : "Edit car name:",
            car.name
        );

        if (newName === null || newName.trim() === "") return;

        const newYear = prompt(
            amharic ? "የሞዴል ዓመት ያስተካክሉ:" : "Edit model year:",
            car.year
        );

        if (newYear === null || newYear.trim() === "") return;

        const newPrice = prompt(
            amharic ? "ዋጋ ያስተካክሉ:" : "Edit price:",
            car.price || ""
        );

        if (newPrice === null || newPrice.trim() === "") return;

        const newMileage = prompt(
            amharic ? "ርቀት ያስተካክሉ:" : "Edit mileage:",
            car.mileage || ""
        );

        if (newMileage === null || newMileage.trim() === "") return;

        car.name = newName.trim();
        car.year = newYear.trim();
        car.price = newPrice.trim();
        car.mileage = newMileage.trim();

        localStorage.setItem("habeshaCars", JSON.stringify(savedCars));

        renderSavedCars();

        alert(amharic ? "መረጃው ተሻሽሏል!" : "Car updated successfully!");

    });

    actionCell.appendChild(editButton);


    // DELETE BUTTON
    const deleteButton = document.createElement("button");

    deleteButton.textContent =
        document.documentElement.lang === "am" ? "ሰርዝ" : "Delete";

    deleteButton.style.background = "#c0392b";
    deleteButton.style.color = "white";
    deleteButton.style.border = "none";
    deleteButton.style.padding = "8px 14px";
    deleteButton.style.borderRadius = "5px";
    deleteButton.style.cursor = "pointer";

    deleteButton.addEventListener("click", function() {

        const amharic = document.documentElement.lang === "am";

        const confirmation = amharic
            ? "ይህን መኪና መሰረዝ ይፈልጋሉ?"
            : "Are you sure you want to delete this car?";

        if (confirm(confirmation)) {

            savedCars.splice(index, 1);

            localStorage.setItem("habeshaCars", JSON.stringify(savedCars));

            renderSavedCars();

        }

    });

    actionCell.appendChild(deleteButton);

    // Add action column to the row
    newRow.appendChild(actionCell);

    // Add complete row to the table
    carsTable.appendChild(newRow);

}


// ======================================
// DISPLAY ALL CARS
// ======================================

function renderSavedCars() {

    if (!carsTable) return;

    carsTable.innerHTML = "";

    savedCars.forEach(function(car, index) {
        displayCar(car, index);
    });

    // Update Total Cars counter
    const totalCarsCount = document.getElementById("totalCarsCount");

    if (totalCarsCount) {
        totalCarsCount.textContent = savedCars.length;
    }

}


// ======================================
// LOAD CARS WHEN DASHBOARD OPENS
// ======================================

if (carsTable) {
    renderSavedCars();
}


// ======================================
// ADD NEW CAR
// ======================================

if (addCarForm) {

    addCarForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fields = addCarForm.querySelectorAll(
            ".car-form-grid input, .car-form-grid select"
        );

        const newCar = {

            name: fields[0].value,
            year: fields[1].value,
            price: fields[2].value,
            mileage: fields[3].value,
            transmission: fields[4].value,
            fuel: fields[5].value,
            condition: fields[6].value,
            category: fields[7].value

        };

        savedCars.push(newCar);

        localStorage.setItem("habeshaCars", JSON.stringify(savedCars));

        renderSavedCars();

        carFormMessage.textContent =
            document.documentElement.lang === "am"
                ? "መኪናው በተሳካ ሁኔታ ታክሏል!"
                : "Car added successfully!";

        addCarForm.reset();

    });

}
