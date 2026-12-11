
// Get HTML elements
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const carContainer = document.getElementById("carContainer");
const noResults = document.getElementById("noResults");

// SEARCH AND PRICE FILTER
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchValue = searchInput.value.toLowerCase().trim();
    const maxPrice = Number(priceFilter.value) || Infinity;

    const cars = document.querySelectorAll(".car-card");
    let foundCars = 0;

    cars.forEach(function(car) {
        const carName = car.querySelector("h3").textContent.toLowerCase();
        const priceText = car.querySelector("h4").textContent;
        const carPrice = Number(priceText.replace(/[^0-9]/g, ""));

        const matchesName = carName.includes(searchValue);
        const matchesPrice = carPrice <= maxPrice;

        if (matchesName && matchesPrice) {
            car.style.display = "";
            foundCars++;
        } else {
            car.style.display = "none";
        }
    });

    noResults.hidden = foundCars !== 0;
});

// BILINGUAL LANGUAGE SYSTEM
const languageSwitcher = document.getElementById("languageSwitcher");

function changeLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-am]").forEach(function(element) {
        element.textContent = element.getAttribute("data-" + language);
    });

    const searchBox = document.getElementById("searchInput");

    if (searchBox) {
        searchBox.placeholder = language === "am"
            ? "የመኪና ስም ወይም ሞዴል ይፈልጉ"
            : "Search by car brand or model";
    }

    const searchButton = document.querySelector("#searchForm button");

    if (searchButton) {
        searchButton.textContent = language === "am" ? "ፈልግ" : "Search";
    }

    const priceOptions = document.querySelectorAll("#priceFilter option");

    const englishPrices = [
        "All Prices",
        "Below 1 Million ETB",
        "Below 2 Million ETB",
        "Below 3 Million ETB"
    ];

    const amharicPrices = [
        "ሁሉም ዋጋዎች",
        "ከ1 ሚሊዮን ብር በታች",
        "ከ2 ሚሊዮን ብር በታች",
        "ከ3 ሚሊዮን ብር በታች"
    ];

    priceOptions.forEach(function(option, index) {
        option.textContent = language === "am"
            ? amharicPrices[index]
            : englishPrices[index];
    });
}

languageSwitcher.addEventListener("change", function() {
    changeLanguage(this.value);
});

// CAR DETAILS AND PHOTO GALLERY
const carModal = document.getElementById("carModal");
const closeModal = document.getElementById("closeModal");
const mainGalleryImage = document.getElementById("mainGalleryImage");
const modalCarName = document.getElementById("modalCarName");
const modalCarDetails = document.getElementById("modalCarDetails");

document.querySelectorAll(".view-details").forEach(function(button) {
    button.addEventListener("click", function() {
        const carName = this.dataset.name;
        const isMercedes = carName.includes("Mercedes");

        modalCarName.textContent = carName;

        mainGalleryImage.src = this.dataset.image;

        if (isMercedes) {
            mainGalleryImage.src = "images/mercedes_c_class_front.png";
        }

        modalCarDetails.innerHTML = `
            <p>Year: ${this.dataset.year}</p>
            <p>Price: ${Number(this.dataset.price).toLocaleString()} ETB</p>
            <p>Mileage: ${this.dataset.mileage}</p>
            <p>Transmission: ${this.dataset.transmission}</p>
            <p>Fuel: ${this.dataset.fuel}</p>
            <p>Condition: ${this.dataset.condition}</p>
        `;

        document.querySelector(".gallery-thumbnails").style.display =
            isMercedes ? "flex" : "none";

        carModal.style.display = "flex";
    });
});

// SWITCH MERCEDES DETAIL GALLERY PICTURES
document.querySelectorAll(".gallery-thumbnail").forEach(function(image) {
    image.addEventListener("click", function() {
        mainGalleryImage.src = this.dataset.image;

        document.querySelectorAll(".gallery-thumbnail").forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// CLOSE CAR DETAILS
closeModal.addEventListener("click", function() {
    carModal.style.display = "none";
});

// HOMEPAGE CAR PHOTO GALLERIES
const carGalleries = {
    mercedes: [
        "images/mercedes_c_class_front.png",
        "images/mercedes_c_class_back.png",
        "images/mercedes_c_class_interior.png"
    ],

    camry: [
        "images/toy3.jpeg",
        "images/toy2.jpeg",
        "images/toy1.jpeg"
    ],

    camaro: [
        "images/camaro_front.jpg",
        "images/camaro_back.jpg",
        "images/camaro_interior.jpg"
    ],

    corolla: [
        "images/corolla_front.jpg",
        "images/corolla_back.jpg",
        "images/corolla_interior.jpg"
    ],

   landcruiser2023: [
    "images/toyota_front.jpg",
    "images/toyota_back.jpg",
    "images/toyota_interior.jpg"
],

    rav4: [
        "images/rav4_front.jpg",
        "images/rav4_back.jpg",
        "images/rav4_interior.jpg"
    ],

    tucson: [
        "images/tucson_front.jpg",
        "images/tucson_back.jpg",
        "images/tucson_interior.jpg"
    ],

    bmw: [
        "images/bmw_front.jpg",
        "images/bmw_back.jpg",
        "images/bmw_interior.jpg"
    ],

    kia: [
        "images/kia_front.jpg",
        "images/kia_back.jpg",
        "images/kia_interior.jpg"
    ],

    landcruiser2005: [
        "images/land_cruiser_2005_front.jpg",
        "images/land_cruiser_2005_back.jpg",
        "images/land_cruiser_2005_interior.jpg"
    ],

    mercedesE2005: [
        "images/mercedes_e2005_front.jpg",
        "images/mercedes_e2005_back.jpg",
        "images/mercedes_e2005_interior.jpg"
    ]
};

// START EACH HOMEPAGE GALLERY
document.querySelectorAll("[data-gallery]").forEach(function(gallery) {
    const carType = gallery.dataset.gallery || "mercedes";
    const pictures = carGalleries[carType];

    if (!pictures) return;

    let currentIndex = 0;

    const galleryImage = gallery.querySelector(".car-gallery-image");
    const nextButton = gallery.querySelector(".gallery-next");
    const prevButton = gallery.querySelector(".gallery-prev");
    const counter = gallery.querySelector(".gallery-counter");

    function showPicture() {
        galleryImage.src = pictures[currentIndex];
        counter.textContent = (currentIndex + 1) + " / " + pictures.length;
    }

    nextButton.addEventListener("click", function() {
        currentIndex = (currentIndex + 1) % pictures.length;
        showPicture();
    });

    prevButton.addEventListener("click", function() {
        currentIndex = (currentIndex - 1 + pictures.length) % pictures.length;
        showPicture();
    });
});

// CAR CATEGORY FILTER
const categoryButtons = document.querySelectorAll(".category-btn");
const allCarCards = document.querySelectorAll(".car-card");

categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = this.dataset.category;

        categoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

        allCarCards.forEach(function(car) {
            if (
                selectedCategory === "all" ||
                car.dataset.category === selectedCategory
            ) {
                car.style.display = "";
            } else {
                car.style.display = "none";
            }
        });
    });
});
