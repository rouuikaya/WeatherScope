let dataForecast;
const API_KEY="";
const CARTO_API_KEY = "";
const ville =
    localStorage.getItem("villeActuelle") || "Angers";
const url = `https://weatherscope-yl81.onrender.com/weather?city=${encodeURIComponent(ville)}`;

const temperatureElement =
    document.getElementById("temperature");
        if (temperatureElement){
fetch(url)
        .then(response => response.json())
        .then(data => {console.log(data)
        document.getElementById("temperature").textContent =
            data.main.temp +"°C" ;
        document.getElementById("humidity").textContent =
            data.main.humidity + "%";
        document.getElementById("wind").textContent =
            (data.wind.speed * 3.6).toFixed(1) + " Km/h" ;
        document.getElementById("pressure").textContent =
            data.main.pressure +" hPa" ;
        document.getElementById("feels-like").textContent=
            data.main.feels_like + "°C" ;
        document.getElementById("description").textContent  =
            data.weather[0].description ;
        document.getElementById("city").textContent =
            data.name ;
        const weather =
            data.weather[0].main;
        const heroLeft = document.querySelector(".hero-left");

if (heroLeft) {

    if (weather === "Clear") {
        heroLeft.style.backgroundImage =
            "url('images/background/clear.jpg')";
    }

    else if (weather === "Clouds") {
        heroLeft.style.backgroundImage =
            "url('images/background/clouds.jpg')";
    }

    else if (weather === "Rain" || weather === "Drizzle") {
        heroLeft.style.backgroundImage =
            "url('images/background/rain.jpg')";
    }

    else if (weather === "Snow") {
        heroLeft.style.backgroundImage =
            "url('images/background/snow.jpg')";
    }

    else if (weather === "Thunderstorm") {
        heroLeft.style.backgroundImage =
            "url('images/background/thunderstorm.jpg')";
    }

    else {
        heroLeft.style.backgroundImage =
            "url('images/background/clouds.jpg')";
    }
}


        const weatherIcon = getWeatherIcon(
    weather,
    data.weather[0].icon
        );


        // Afficher l'icône choisie sur la page
        document.getElementById("weather_icon").src =
            weatherIcon;

        // Convertir le timestamp de l'API en date et heure lisibles
        const date = new Date(data.dt*1000);

        // Afficher la date et l'heure au format français
        document.getElementById("datetime").textContent =
            date.toLocaleString("fr-FR") ;
/*
        const maintenant = data.dt;
const lever = data.sys.sunrise;
const coucher = data.sys.sunset;

const estNuit = maintenant < lever || maintenant > coucher;

console.log("Lever :", new Date(lever * 1000).toLocaleTimeString("fr-FR"));
console.log("Coucher :", new Date(coucher * 1000).toLocaleTimeString("fr-FR"));
console.log("Est-ce la nuit ?", estNuit);
*/
        afficherMeteoAccueil(data);

        });
    }


// Choisir le nom du pays à partir de son code
function obtenirNomPays(codePays) {

    const nomsPays =
        new Intl.DisplayNames(
            ["fr"],
            { type: "region" }
        );

    return nomsPays.of(codePays);
}

// Choisir l'icône personnalisée correspondant à la météo
function getWeatherIcon(weather, iconCode) {

    // Nuit : ciel dégagé
    if (iconCode && iconCode.endsWith("n")) {

        if (weather.includes("Clear")) {
            return "images/weather/moon_icon.png";
        }

        if (weather.includes("Clouds")) {
            return "images/weather/night_clouds_icon.png";
        }
    }

    // Jour : quelques nuages
    if (iconCode === "02d") {
        return "images/weather/weather_icon.png";
    }

    // Jour
    if (weather.includes("Thunderstorm")) {
        return "images/weather/thunder_icon.png";
    }

    if (weather.includes("Drizzle")) {
        return "images/weather/rainy-day_icon.png";
    }

    if (weather.includes("Rain")) {
        return "images/weather/rainy-day_icon.png";
    }

    if (weather.includes("Snow")) {
        return "images/weather/snow_icon.png";
    }

    if (
        weather.includes("Mist") ||
        weather.includes("Fog") ||
        weather.includes("Haze") ||
        weather.includes("Smoke")
    ) {
        return "images/weather/cloudy_icon.png";
    }

    if (weather.includes("Clear")) {
        return "images/weather/sun_icon.png";
    }

    if (weather.includes("Clouds")) {
        return "images/weather/cloudy_icon.png";
    }

    return "images/weather/cloudy_icon.png";
}


// Liste des grandes villes à afficher
const grandesVilles = [
    { ville: "Paris", pays: "France" },
    { ville: "Londres", pays: "Royaume-Uni" },
    { ville: "Madrid", pays: "Espagne" },
    { ville: "Rome", pays: "Italie" },
    { ville: "Berlin", pays: "Allemagne" }
];



// Récupérer les données météo d'une ville depuis l'API
async function getWeather(city) {
    const response = await fetch(
        `https://weatherscope-yl81.onrender.com/weather?city=${encodeURIComponent(city)}`
    );

    const data = await response.json();

    return data;
}


// =====================================================
// METTRE À JOUR LA MÉTÉO DE L'ACCUEIL
// =====================================================


let accueilMap = null;
let accueilMarker = null;

function afficherMeteoAccueil(data) {

    const temperatureElement =
        document.getElementById("temperature");

    // Cette fonction concerne uniquement index.html
    if (!temperatureElement) {
        return;
    }


    // Température
    document.getElementById("temperature").textContent =
        Math.round(data.main.temp) + "°C";


    // Humidité
    document.getElementById("humidity").textContent =
        data.main.humidity + "%";


    // Vent
    document.getElementById("wind").textContent =
        (data.wind.speed * 3.6).toFixed(1) + " Km/h";


    // Pression
    document.getElementById("pressure").textContent =
        data.main.pressure + " hPa";


    // Ressenti
    document.getElementById("feels-like").textContent =
        Math.round(data.main.feels_like) + "°C";


    // Description
    document.getElementById("description").textContent =
        data.weather[0].description;


    // Ville
    document.getElementById("city").textContent =
        data.name;


    // Icône météo
    const weather =
        data.weather[0].main;

    const weatherIcon =
        getWeatherIcon(
            weather,
            data.weather[0].icon
        );

    document.getElementById("weather_icon").src =
        weatherIcon;


    // Date / heure
    const date =
        new Date(data.dt * 1000);

    document.getElementById("datetime").textContent =
        date.toLocaleString("fr-FR");


    // Fond dynamique
    const heroLeft =
        document.querySelector(".hero-left");

    if (heroLeft) {

        if (weather === "Clear") {
            heroLeft.style.backgroundImage =
                "url('images/background/clear.jpg')";
        }

        else if (weather === "Clouds") {
            heroLeft.style.backgroundImage =
                "url('images/background/clouds.jpg')";
        }

        else if (
            weather === "Rain" ||
            weather === "Drizzle"
        ) {
            heroLeft.style.backgroundImage =
                "url('images/background/rain.jpg')";
        }

        else if (weather === "Snow") {
            heroLeft.style.backgroundImage =
                "url('images/background/snow.jpg')";
        }

        else if (weather === "Thunderstorm") {
            heroLeft.style.backgroundImage =
                "url('images/background/thunderstorm.jpg')";
        }

        else {
            heroLeft.style.backgroundImage =
                "url('images/background/clouds.jpg')";
        }
    }



        // =====================================================
    // METTRE À JOUR LA CARTE
    // =====================================================

    initialiserCarteAccueil(data);


}


function initialiserCarteAccueil(data) {

    const mapElement =
        document.getElementById("map");

    if (!mapElement) {
        return;
    }

    // Créer la carte une seule fois
    if (!accueilMap) {

        accueilMap =
            L.map("map").setView(
                [data.coord.lat, data.coord.lon],
                10
            );

        L.tileLayer(
    `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attribution/">CARTO</a>',
        maxZoom: 20
    }
).addTo(accueilMap);

        L.tileLayer(
            `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
            {
                opacity: 1
            }
        ).addTo(accueilMap);

    } else {

        // La carte existe déjà :
        // on la déplace vers la nouvelle ville
        accueilMap.setView(
            [data.coord.lat, data.coord.lon],
            10
        );

    }

    // Supprimer l'ancien marqueur
    if (accueilMarker) {

        accueilMap.removeLayer(
            accueilMarker
        );

    }

    // Créer le nouveau marqueur
    accueilMarker =
        L.marker(
            [data.coord.lat, data.coord.lon]
        ).addTo(accueilMap);

    accueilMarker.bindPopup(`
        <div class="weather-popup">

            <h3>${data.name}</h3>

            <div class="popup-temp">

                <img
                    src="${getWeatherIcon(
                        data.weather[0].main,
                        data.weather[0].icon
                    )}"
                    alt="Météo"
                >

                <span>
                    ${Math.round(data.main.temp)}°C
                </span>

            </div>

        </div>
    `);

    accueilMarker.openPopup();
}




// Récupérer le conteneur qui accueillera les villes
const citiesContainer = document.getElementById("cities-container");
if (citiesContainer) {

// Récupérer la météo des grandes villes et les afficher dans le tableau
async function afficherVilles() {

    for (const city of grandesVilles) {

        const data = await getWeather(city.ville);

        const row = document.createElement("div");
        row.classList.add("city-row");

        row.innerHTML = `
    <span>${city.ville}</span>
    <span>${city.pays}</span>
    <span>${Math.round(data.main.temp)}°C</span>
    <span>${data.weather[0].description}</span>
    <span>${data.main.humidity}%</span>
    <span>${(data.wind.speed * 3.6).toFixed(1)} km/h</span>
    <span>${Math.round(data.main.temp_min)}° / ${Math.round(data.main.temp_max)}°</span>
`;
    citiesContainer.appendChild(row);
    }
}

// Afficher les grandes villes
afficherVilles();
}
// Récupérer les prévisions météo d'une ville depuis l'API
async function getForecast(city) {
    const response = await fetch(
        `https://weatherscope-yl81.onrender.com/forecast?city=${encodeURIComponent(city)}`
    );

    const data = await response.json();

    return data;
}


// Récupérer le conteneur des prévisions horaires
const hourlyForecast = document.querySelector(".hourly-forecast");

if (hourlyForecast) {
// Récupérer et afficher les prévisions météo des prochaines heures
async function afficherPrevisions() {

    const data = await getForecast(
    localStorage.getItem("villeActuelle") || "Angers"
);

const pays = obtenirNomPays(data.city.country);

document.getElementById("forecast-city").textContent =
    data.city.name + ", " + pays;
    hourlyForecast.innerHTML = "";

    for (let i = 0; i < 8; i++) {

        const forecast = data.list[i];

        const card = document.createElement("div");
        card.classList.add("forecast-card");

        const heure = forecast.dt_txt.split(" ")[1].slice(0, 5);
        const temperature = Math.round(forecast.main.temp);
        const humidite = forecast.main.humidity;
        const vent = (forecast.wind.speed * 3.6).toFixed(1);
        const weather = forecast.weather[0].main;
        const icon = getWeatherIcon(
    weather,
    forecast.weather[0].icon
);

        card.innerHTML = `
            <span class="forecast-time">${heure}</span>
            <img src="${icon}" alt="Météo">
            <strong>${temperature}°C</strong>
            <span>${humidite}%</span>
            <span>${vent} km/h</span>
        `;

        hourlyForecast.appendChild(card);
    }
}

// Afficher les prévisions météo
afficherPrevisions();
}



const dailyForecast =
    document.querySelector(".daily-forecast");



if (dailyForecast && hourlyForecast){
async function afficherPrevisionsJours() {

    const data = await getForecast(
    localStorage.getItem("villeActuelle") || "Angers"
);

    dataForecast = data;

    afficherDetailsJourAccueil(
    data.list[0].dt_txt.split(" ")[0]
);


    dailyForecast.innerHTML = "";

    // Regrouper les prévisions par jour
    const jours = {};

    for (const forecast of data.list) {

        const date = forecast.dt_txt.split(" ")[0];

        if (!jours[date]) {
            jours[date] = [];
        }

        jours[date].push(forecast);
    }

    const dates = Object.keys(jours);

    const boutonsJours = document.querySelectorAll(".forecast-days .day");

boutonsJours.forEach(function(bouton, index) {

    const date = dates[index];

    if (!date) {
        bouton.style.display = "none";
        return;
    }

    bouton.dataset.date = date;

    const dateObjet = new Date(date);

    if (index === 0) {
        bouton.textContent = "Aujourd'hui";
    } else {
        bouton.textContent = dateObjet.toLocaleDateString(
            "fr-FR",
            { weekday: "long" }
        );
    }

    bouton.addEventListener("click", function() {

        boutonsJours.forEach(function(b) {
            b.classList.remove("active");
        });

        bouton.classList.add("active");

        afficherPrevisionsHoraires(date);
        afficherDetailsJourAccueil(date);
    });
});

    // Créer une carte pour chaque jour
    for (const date in jours) {

        const forecasts = jours[date];

        let temperatureMin = Infinity;
        let temperatureMax = -Infinity;

        // Chercher min et max de la journée
        for (const forecast of forecasts) {

            temperatureMin = Math.min(
                temperatureMin,
                forecast.main.temp_min
            );

            temperatureMax = Math.max(
                temperatureMax,
                forecast.main.temp_max
            );
        }

        // Chercher une prévision vers midi pour l'icône
        let forecastMidi = forecasts[0];

        for (const forecast of forecasts) {

            const heure = forecast.dt_txt.split(" ")[1];

            if (heure.startsWith("12:00")) {
                forecastMidi = forecast;
                break;
            }
        }


        const weather = forecastMidi.weather[0].main;

        const icon = getWeatherIcon(
    weather,
    forecastMidi.weather[0].icon
);

        const dateObjet = new Date(date);

        const nomJour = dateObjet.toLocaleDateString(
            "fr-FR",
            { weekday: "long" }
        );

        const dateAffichee = dateObjet.toLocaleDateString(
            "fr-FR",
            {
                day: "numeric",
                month: "long"
            }
        );

        const card = document.createElement("button");

        card.classList.add("daily-card");

        card.dataset.date = date;

        card.innerHTML = `
            <strong class="daily-day">
                ${nomJour}
            </strong>

            <span class="daily-date">
                ${dateAffichee}
            </span>

            <img src="${icon}" alt="Météo">

            <strong class="daily-max">
                ${Math.round(temperatureMax)}°C
            </strong>

            <span class="daily-min">
                ${Math.round(temperatureMin)}°C
            </span>

            <span class="daily-humidity">
                ${forecastMidi.main.humidity}%
            </span>
        `;
        card.addEventListener("click", function() {

    document.querySelectorAll(".daily-card").forEach(function(c) {
        c.classList.remove("active");
    });

    card.classList.add("active");

    document.querySelectorAll(".forecast-days .day").forEach(function(bouton) {
        bouton.classList.remove("active");

        if (bouton.dataset.date === date) {
            bouton.classList.add("active");
        }
    });

    afficherPrevisionsHoraires(date);
    afficherDetailsJourAccueil(date);

});
        dailyForecast.appendChild(card);
    }
}

afficherPrevisionsJours();



// Afficher les prévisions météo heure par heure pour le jour sélectionné
function afficherPrevisionsHoraires(date) {

    hourlyForecast.innerHTML = "";

    for (const forecast of dataForecast.list) {

        const forecastDate = forecast.dt_txt.split(" ")[0];

        if (forecastDate !== date) {
            continue;
        }

        const card = document.createElement("div");

        card.classList.add("forecast-card");

        const heure = forecast.dt_txt
            .split(" ")[1]
            .slice(0, 5);

        const temperature = Math.round(forecast.main.temp);

        const humidite = forecast.main.humidity;

        const vent = (forecast.wind.speed * 3.6).toFixed(1);

        const weather = forecast.weather[0].main;

        console.log(
    heure,
    "météo =",
    weather,
    "description =",
    forecast.weather[0].description,
    "icon OpenWeather =",
    forecast.weather[0].icon
);



        const icon = getWeatherIcon(
    weather,
    forecast.weather[0].icon
);
        console.log(heure, weather, icon);
        card.innerHTML = `
            <span class="forecast-time">${heure}</span>

            <img src="${icon}" alt="Météo">

            <strong>${temperature}°C</strong>

            <span>${humidite}%</span>

            <span>${vent} km/h</span>
        `;

        hourlyForecast.appendChild(card);
    }
}
}

const forecastDetails =
    document.querySelector(".forecast-details");

if (forecastDetails) {
// Calculer et afficher les détails météo du jour sélectionné
function afficherDetailsJourAccueil(date) {

    const previsionsJour = dataForecast.list.filter(function(forecast) {

        return forecast.dt_txt.split(" ")[0] === date;

    });

    if (previsionsJour.length === 0) {
        return;
    }

    let temperatureMin = Infinity;
    let temperatureMax = -Infinity;

    let humidite = 0;
    let vent = 0;
    let ressenti = 0;
    let pression = 0;
    let visibilite = 0;

    for (const forecast of previsionsJour) {

        temperatureMin = Math.min(
            temperatureMin,
            forecast.main.temp_min
        );

        temperatureMax = Math.max(
            temperatureMax,
            forecast.main.temp_max
        );

        humidite += forecast.main.humidity;
        vent += forecast.wind.speed;
        ressenti += forecast.main.feels_like;
        pression += forecast.main.pressure;
        visibilite += forecast.visibility;
    }

    const nombre = previsionsJour.length;

    const details = document.querySelectorAll(
        ".forecast-details .detail-row strong"
    );

    details[0].textContent =
        Math.round(temperatureMax) + "°C";

    details[1].textContent =
        Math.round(temperatureMin) + "°C";

    details[2].textContent =
        Math.round(humidite / nombre) + "%";

    details[3].textContent =
        (vent / nombre * 3.6).toFixed(1) + " km/h";

    details[4].textContent =
        Math.round(ressenti / nombre) + "°C";

    details[5].textContent =
        Math.round(pression / nombre) + " hPa";

    details[6].textContent =
        (visibilite / nombre / 1000).toFixed(1) + " km";

    details[7].textContent =
        "Non disponible";
}
}
// =====================================================
// RECHERCHE GLOBALE DU HEADER
// Fonctionne sur toutes les pages
// =====================================================

const globalSearchForm =
    document.getElementById("global-search-form");

const globalCitySearch =
    document.getElementById("global-city-search");

if (globalSearchForm && globalCitySearch) {

    globalSearchForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const ville =
                globalCitySearch.value.trim();

            if (ville === "") {
                return;
            }

            try {

                const data =
                    await getWeather(ville);

                if (data.cod !== 200) {

                    alert("Ville introuvable.");

                    return;
                }

                // Enregistrer la ville recherchée
                localStorage.setItem(
                    "villeRecherchee",
                    data.name
                );

                localStorage.setItem(
                    "villeActuelle",
                    data.name
                );

                // Aller directement vers les prévisions
                window.location.href =
                    "previsions.html";

            } catch (error) {

                console.error(
                    "Erreur lors de la recherche :",
                    error
                );

            }

        }
    );

}
const searchInput = document.getElementById("city-search");
const searchForm = document.getElementById("search-form");

if (searchForm) {

    searchForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const villeRecherchee = searchInput.value.trim();

        if (villeRecherchee === "") {
            return;
        }

        try {

            const data = await getWeather(villeRecherchee);

            if (data.cod !== 200) {
                console.log("Ville introuvable");
                return;
            }

            localStorage.setItem(
    "villeRecherchee",
    data.name
);

localStorage.setItem(
    "villeActuelle",
    data.name
);

            window.location.href = "previsions.html";

        } catch (error) {

            console.error(
                "Erreur lors de la recherche :",
                error
            );

        }

    });

}

const welcomeOverlay =
    document.getElementById("welcome-overlay");

if (welcomeOverlay) {


        // =====================================================
    // AFFICHER L'ÉCRAN DE BIENVENUE UNE SEULE FOIS
    // =====================================================

    const navigation =
    performance.getEntriesByType("navigation")[0];

const typeNavigation =
    navigation ? navigation.type : "navigate";

const siteDejaCommence =
    sessionStorage.getItem("weatherScopeStarted");

if (
    typeNavigation !== "reload" &&
    siteDejaCommence === "oui"
) {
    welcomeOverlay.classList.add("hidden");
}
    // =========================================================
// ÉCRITURE DE "BIENVENUE"
// =========================================================

function ecrireBienvenue() {

    const message =
        document.getElementById("welcome-message");

    if (!message) {
        return;
    }

    const texte = "Bienvenue";

    message.textContent = "";
    message.classList.add("visible");

    let position = 0;

    const intervalle = setInterval(function() {

        message.textContent += texte[position];

        position++;

        if (position >= texte.length) {

            clearInterval(intervalle);

        }

    }, 150);
}


    setTimeout(function() {
        ecrireBienvenue();
    }, 3000);

    setTimeout(function() {

    const actions =
        document.querySelector(".welcome-actions");

    if (!actions) {
        return;
    }

    actions.classList.add("visible");

}, 5000);

// =====================================================
// BOUTON : UTILISER MA POSITION
// =====================================================

const boutonPosition =
    document.getElementById("welcome-location-button");

if (boutonPosition) {

    boutonPosition.addEventListener(
        "click",
        function() {

            if (!navigator.geolocation) {

                alert(
                    "La géolocalisation n'est pas disponible sur ce navigateur."
                );

                return;
            }

           navigator.geolocation.getCurrentPosition(

    function(position) {

        const latitude =
    position.coords.latitude;

const longitude =
    position.coords.longitude;

console.log("Latitude :", latitude);
console.log("Longitude :", longitude);

// Récupérer la météo de la position
const urlPosition =
    `https://weatherscope-yl81.onrender.com/weather-position?lat=${latitude}&lon=${longitude}`;

fetch(urlPosition)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {

        console.log("Météo de ma position :", data);

        // Sauvegarder la ville trouvée
       localStorage.setItem(
    "villeLocalisation",
    data.name
);

localStorage.setItem(
    "villeActuelle",
    data.name
);

        // Afficher immédiatement la météo GPS
        afficherMeteoAccueil(data);

        // Mémoriser que le site a été commencé
        sessionStorage.setItem(
        "weatherScopeStarted",
        "oui"
        );
        // Fermer l'écran de bienvenue
welcomeOverlay.classList.add("hidden");


    });

    },

    function(error) {

        console.log(
            "Géolocalisation refusée ou impossible :",
            error
        );

    }

);

        }
    );

}

// =====================================================
// BOUTON : RECHERCHER UNE VILLE
// =====================================================

const boutonRecherche =
    document.getElementById("welcome-search-button");

if (boutonRecherche) {

    boutonRecherche.addEventListener(
        "click",
        function() {

            const actions =
                document.querySelector(".welcome-actions");

            const message =
                document.getElementById("welcome-message");

            if (actions) {
                actions.classList.add("hidden");
            }

            if (message) {
                message.textContent =
                    "Recherchez votre ville";
            }

            const welcomeScreen =
    document.querySelector(".welcome-screen");

const searchBox =
    document.querySelector(".welcome-search");

if (welcomeScreen) {
    welcomeScreen.classList.add("search-mode");
}

if (searchBox) {
    setTimeout(function() {

        searchBox.classList.add("visible");

    }, 250);
}

        }
    );

}

// =====================================================
// RECHERCHE DEPUIS L'ÉCRAN DE BIENVENUE
// =====================================================

const welcomeSearchForm =
    document.getElementById("welcome-search-form");

const welcomeCitySearch =
    document.getElementById("welcome-city-search");

if (welcomeSearchForm) {

    welcomeSearchForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const ville =
                welcomeCitySearch.value.trim();

            if (ville === "") {
                return;
            }

            try {

                const data =
                    await getWeather(ville);

                if (data.cod !== 200) {

                    console.log(
                        "Ville introuvable"
                    );

                    return;
                }

                // Enregistrer la ville choisie
                localStorage.setItem(
                    "villeRecherchee",
                    data.name
                );

                localStorage.setItem(
                    "villeActuelle",
                    data.name
                );


                sessionStorage.setItem(
                "weatherScopeStarted",
                "oui"
                );

                // Afficher immédiatement la nouvelle ville
                afficherMeteoAccueil(data);


                // Fermer l'écran de bienvenue
                welcomeOverlay.classList.add(
                    "hidden"
                );

                // Retourner à l'accueil
                //window.location.href = "index.html";

            } catch (error) {

                console.error(
                    "Erreur lors de la recherche :",
                    error
                );

            }

        }
    );

}

}

// =========================================================
// ANIMATION DES SECTIONS DE INDEX.HTML
// =========================================================

const elementsScroll =
    document.querySelectorAll(".scroll-reveal");

if (elementsScroll.length > 0) {

    const observer =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.15
            }
        );

    elementsScroll.forEach(function(element) {

        observer.observe(element);

    });
}
// =========================================================
// PAGE PRÉVISIONS
// =========================================================

const previsionPage = document.querySelector(".prevision-page");

if (previsionPage) {

    // =====================================================
    // VILLE TEMPORAIRE
    // =====================================================

    const villePrevision =
    localStorage.getItem("villeActuelle") ||
    localStorage.getItem("villeRecherchee") ||
    "Angers";

    // Données des prévisions
    let previsionData = null;


    // =====================================================
    // METEO ACTUELLE
    // =====================================================

    async function afficherMeteoPrevision() {

        try {

            const data = await getWeather(villePrevision);

            // -------------------------
            // Ville
            // -------------------------

            const pays = obtenirNomPays(data.sys.country);

            document.getElementById("prevision-city").textContent =
                data.name + ", " + pays;


            // -------------------------
            // Coordonnées
            // -------------------------

            const latitude =
                data.coord.lat.toFixed(2);

            const longitude =
                data.coord.lon;

            let directionLongitude;

            if (longitude >= 0) {
                directionLongitude = "E";
            } else {
                directionLongitude = "O";
            }

            document.getElementById("prevision-coordinates").textContent =
                latitude + "° N · " +
                Math.abs(longitude).toFixed(2) + "° " +
                directionLongitude;


            // -------------------------
            // Température
            // -------------------------

            document.getElementById(
                "prevision-current-temperature"
            ).textContent =
                Math.round(data.main.temp) + "°C";


            // -------------------------
            // Description
            // -------------------------

            document.getElementById(
                "prevision-current-description"
            ).textContent =
                data.weather[0].description;


            // -------------------------
            // Ressenti
            // -------------------------

            document.getElementById(
                "prevision-feels-like"
            ).textContent =
                Math.round(data.main.feels_like) + "°C";


            // -------------------------
            // Humidité
            // -------------------------

            document.getElementById(
                "prevision-humidity"
            ).textContent =
                data.main.humidity + "%";


            // -------------------------
            // Vent
            // -------------------------

            document.getElementById(
                "prevision-wind"
            ).textContent =
                (data.wind.speed * 3.6).toFixed(1) + " km/h";


            // -------------------------
            // Pression
            // -------------------------

            document.getElementById(
                "prevision-pressure"
            ).textContent =
                data.main.pressure + " hPa";


            // -------------------------
            // Visibilité
            // -------------------------

            document.getElementById(
                "prevision-visibility"
            ).textContent =
                (data.visibility / 1000).toFixed(1) + " km";


            // -------------------------
            // Icône météo
            // -------------------------

            const weather =
                data.weather[0].main;

            const icon =
                getWeatherIcon(
                    weather,
                    data.weather[0].icon
                );

            document.getElementById(
                "prevision-current-icon"
            ).src = icon;


            // -------------------------
            // Heure
            // -------------------------

            const date =
                new Date(data.dt * 1000);

            document.getElementById(
                "prevision-current-time"
            ).textContent =
                date.toLocaleTimeString(
                    "fr-FR",
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            // -------------------------
            // CONDITIONS ACTUELLES
            // -------------------------

            document.getElementById(
                "condition-humidity"
            ).textContent =
                data.main.humidity + "%";

            document.getElementById(
                "condition-wind"
            ).textContent =
                (data.wind.speed * 3.6).toFixed(1) + " km/h";

            document.getElementById(
                "condition-pressure"
            ).textContent =
                data.main.pressure + " hPa";

            document.getElementById(
                "condition-visibility"
            ).textContent =
                (data.visibility / 1000).toFixed(1) + " km";

            document.getElementById(
                "condition-feels-like"
            ).textContent =
                Math.round(data.main.feels_like) + "°C";


        } catch (error) {

            console.error(
                "Erreur météo actuelle :",
                error
            );

        }
    }


    // =====================================================
    // PRÉVISIONS DES 5 JOURS
    // =====================================================

    async function chargerPrevisions() {

    try {

        previsionData =
            await getForecast(villePrevision);


        const dateAujourdHui =
            obtenirDateDuJour();


        afficherPrevisionsHoraires(
            dateAujourdHui
        );


        afficherPrevisionsJours();


        // Afficher les détails d'aujourd'hui
        afficherDetailsJour(
    dateAujourdHui
);

    } catch (error) {

        console.error(
            "Erreur prévisions :",
            error
        );

    }
}


    // =====================================================
    // DATE DU JOUR
    // =====================================================

    function obtenirDateDuJour() {

        const maintenant =
            new Date();

        const annee =
            maintenant.getFullYear();

        const mois =
            String(
                maintenant.getMonth() + 1
            ).padStart(2, "0");

        const jour =
            String(
                maintenant.getDate()
            ).padStart(2, "0");

        return annee + "-" + mois + "-" + jour;
    }


    // =====================================================
    // PRÉVISIONS HORAIRES
    // =====================================================

    function afficherPrevisionsHoraires(dateRecherchee) {

        const conteneur =
            document.getElementById(
                "prevision-hourly-chart"
            );

        if (!conteneur || !previsionData) {
            return;
        }


        // Vider l'ancien contenu

        conteneur.innerHTML = "";


        // Récupérer les prévisions du jour

        const previsions =
            previsionData.list.filter(
                function(forecast) {

                    return forecast.dt_txt.split(" ")[0]
                        === dateRecherchee;

                }
            );


        if (previsions.length === 0) {

            conteneur.innerHTML =
                "<p>Aucune prévision disponible.</p>";

            return;
        }


        // -------------------------------------------------
        // Conteneur des cartes horaires
        // -------------------------------------------------

        const listeHoraires =
            document.createElement("div");

        listeHoraires.classList.add(
            "prevision-hourly-items"
        );


        // -------------------------------------------------
        // Températures pour le graphique
        // -------------------------------------------------

        const temperatures = [];


        // -------------------------------------------------
        // Créer les prévisions horaires
        // -------------------------------------------------

        previsions.forEach(
            function(forecast) {

                const carte =
                    document.createElement("div");

                // IMPORTANT :
                // nom unique à previsions.html

                carte.classList.add(
                    "prevision-hourly-card"
                );


                const heure =
                    forecast.dt_txt
                        .split(" ")[1]
                        .slice(0, 5);


                const temperature =
                    Math.round(
                        forecast.main.temp
                    );


                const humidite =
                    forecast.main.humidity;


                const vent =
                    (
                        forecast.wind.speed * 3.6
                    ).toFixed(1);


                const weather =
                    forecast.weather[0].main;


                const icon =
                    getWeatherIcon(
                        weather,
                        forecast.weather[0].icon
                    );


                temperatures.push(
                    temperature
                );


                carte.innerHTML = `

                    <span class="prevision-hourly-time">
                        ${heure}
                    </span>

                    <img
                        class="prevision-hourly-icon"
                        src="${icon}"
                        alt="Météo"
                    >

                    <strong class="prevision-hourly-temperature">
                        ${temperature}°C
                    </strong>

                    <span class="prevision-hourly-humidity">
                        ${humidite}%
                    </span>

                    <span class="prevision-hourly-wind">
                        ${vent} km/h
                    </span>

                `;


                listeHoraires.appendChild(
                    carte
                );

            }
        );


        conteneur.appendChild(
            listeHoraires
        );


        // -------------------------------------------------
        // Créer la courbe des températures
        // -------------------------------------------------

        creerCourbeTemperature(
            conteneur,
            temperatures
        );
    }


    // =====================================================
    // COURBE DES TEMPÉRATURES
    // =====================================================

    function creerCourbeTemperature(
        conteneur,
        temperatures
    ) {

        if (temperatures.length === 0) {
            return;
        }


        const largeur =
            Math.max(
                temperatures.length * 120,
                700
            );

        const hauteur = 90;

        const marge = 15;


        const temperatureMin =
            Math.min(...temperatures);

        const temperatureMax =
            Math.max(...temperatures);


        const difference =
            temperatureMax - temperatureMin;


        const points = temperatures.map(
            function(temperature, index) {

                const x =
                    marge +
                    index *
                    (
                        (largeur - 2 * marge) /
                        Math.max(
                            temperatures.length - 1,
                            1
                        )
                    );


                let y;


                if (difference === 0) {

                    y =
                        hauteur / 2;

                } else {

                    y =
                        hauteur -
                        marge -
                        (
                            (temperature - temperatureMin)
                            / difference
                        )
                        *
                        (
                            hauteur - 2 * marge
                        );

                }


                return {
                    x: x,
                    y: y
                };

            }
        );


        // -------------------------------------------------
        // SVG
        // -------------------------------------------------

        const svg =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "svg"
            );

        svg.classList.add(
            "prevision-temperature-chart"
        );

        svg.setAttribute(
            "viewBox",
            `0 0 ${largeur} ${hauteur}`
        );


        // -------------------------------------------------
        // Ligne de la courbe
        // -------------------------------------------------

        const ligne =
            document.createElementNS(
                "http://www.w3.org/2000/svg",
                "polyline"
            );


        ligne.setAttribute(
            "points",
            points
                .map(
                    function(point) {
                        return point.x + "," + point.y;
                    }
                )
                .join(" ")
        );


        ligne.setAttribute(
            "fill",
            "none"
        );

        ligne.setAttribute(
            "stroke",
            "#3b82f6"
        );

        ligne.setAttribute(
            "stroke-width",
            "3"
        );

        ligne.setAttribute(
            "stroke-linecap",
            "round"
        );

        ligne.setAttribute(
            "stroke-linejoin",
            "round"
        );


        svg.appendChild(
            ligne
        );


        // -------------------------------------------------
        // Petits points
        // -------------------------------------------------

        points.forEach(
            function(point) {

                const cercle =
                    document.createElementNS(
                        "http://www.w3.org/2000/svg",
                        "circle"
                    );


                cercle.setAttribute(
                    "cx",
                    point.x
                );

                cercle.setAttribute(
                    "cy",
                    point.y
                );

                cercle.setAttribute(
                    "r",
                    "5"
                );

                cercle.setAttribute(
                    "fill",
                    "#3b82f6"
                );


                svg.appendChild(
                    cercle
                );

            }
        );


        conteneur.appendChild(
            svg
        );
    }


    // =====================================================
    // 5 PROCHAINS JOURS
    // =====================================================

    function afficherPrevisionsJours() {

        const conteneur =
            document.getElementById(
                "prevision-week-container"
            );

        if (!conteneur || !previsionData) {
            return;
        }


        conteneur.innerHTML = "";


        // -------------------------------------------------
        // Regrouper les données par date
        // -------------------------------------------------

        const jours = {};


        previsionData.list.forEach(
            function(forecast) {

                const date =
                    forecast.dt_txt.split(" ")[0];


                if (!jours[date]) {
                    jours[date] = [];
                }


                jours[date].push(
                    forecast
                );

            }
        );


        const dates =
            Object.keys(jours)
                .slice(0, 5);


        // -------------------------------------------------
        // Créer les 5 cartes
        // -------------------------------------------------

        dates.forEach(
            function(date, index) {

                const forecasts =
                    jours[date];


                let temperatureMin =
                    Infinity;

                let temperatureMax =
                    -Infinity;


                forecasts.forEach(
                    function(forecast) {

                        temperatureMin =
                            Math.min(
                                temperatureMin,
                                forecast.main.temp_min
                            );

                        temperatureMax =
                            Math.max(
                                temperatureMax,
                                forecast.main.temp_max
                            );

                    }
                );


                // Prévision proche de midi

                let forecastChoisie =
                    forecasts[0];


                forecasts.forEach(
                    function(forecast) {

                        const heure =
                            forecast.dt_txt
                                .split(" ")[1];


                        if (
                            heure.startsWith("12:00")
                        ) {

                            forecastChoisie =
                                forecast;

                        }

                    }
                );


                const weather =
                    forecastChoisie.weather[0].main;


                const icon =
                    getWeatherIcon(
                        weather,
                        forecastChoisie.weather[0].icon
                    );


                const dateObjet =
                    new Date(
                        date + "T12:00:00"
                    );


                let nomJour;


                if (index === 0) {

                    nomJour =
                        "Aujourd'hui";

                } else {

                    nomJour =
                        dateObjet.toLocaleDateString(
                            "fr-FR",
                            {
                                weekday: "long"
                            }
                        );

                }


                const dateAffichee =
                    dateObjet.toLocaleDateString(
                        "fr-FR",
                        {
                            day: "numeric",
                            month: "long"
                        }
                    );


                // -------------------------------------------------
                // CARTE UNIQUE À PREVISIONS.HTML
                // -------------------------------------------------

                const carte =
                    document.createElement("button");


                carte.type = "button";


                carte.classList.add(
                    "prevision-daily-card"
                );


                carte.dataset.date =
                    date;


                carte.innerHTML = `

                    <strong class="prevision-daily-day">
                        ${nomJour}
                    </strong>

                    <span class="prevision-daily-date">
                        ${dateAffichee}
                    </span>

                    <img
                        class="prevision-daily-icon"
                        src="${icon}"
                        alt="Météo"
                    >

                    <strong class="prevision-daily-max">
                        ${Math.round(temperatureMax)}°C
                    </strong>

                    <span class="prevision-daily-min">
                        ${Math.round(temperatureMin)}°C
                    </span>

                    <span class="prevision-daily-humidity">
                        ${forecastChoisie.main.humidity}%
                    </span>

                `;


                // -------------------------------------------------
                // Cliquer sur un jour
                // -------------------------------------------------

                carte.addEventListener(
                    "click",
                    function() {

                        document
                            .querySelectorAll(
                                ".prevision-daily-card"
                            )
                            .forEach(
                                function(carteJour) {

                                    carteJour.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        carte.classList.add(
                            "active"
                        );


                        afficherPrevisionsHoraires(date);
                        // Changer la carte des détails
                        afficherDetailsJourAccueil(date);

                    }
                );


                conteneur.appendChild(
                    carte
                );

            }
        );


        // Aujourd'hui sélectionné au départ

        const premiereCarte =
            conteneur.querySelector(
                ".prevision-daily-card"
            );


        if (premiereCarte) {

            premiereCarte.classList.add(
                "active"
            );

        }
    }


    // =====================================================
    // LANCEMENT
    // =====================================================

    afficherMeteoPrevision();

    chargerPrevisions();
    // =========================================================
// CHANGER LES DÉTAILS DU JOUR SÉLECTIONNÉ
// =========================================================

// =========================================================
// CHANGER LES DÉTAILS DU JOUR SÉLECTIONNÉ
// =========================================================

function afficherDetailsJour(date) {

    // Vérifier que les données existent
    if (!previsionData) {
        return;
    }

    // Récupérer les prévisions du jour sélectionné
    const previsionsJour =
        previsionData.list.filter(function(forecast) {

            return forecast.dt_txt.split(" ")[0] === date;

        });


    if (previsionsJour.length === 0) {
        return;
    }


    // =====================================================
    // VARIABLES
    // =====================================================

    let humidite = 0;
    let vent = 0;
    let pression = 0;
    let visibilite = 0;
    let ressenti = 0;


    // =====================================================
    // CALCULER LES MOYENNES
    // =====================================================

    for (const forecast of previsionsJour) {

        humidite += forecast.main.humidity;

        vent += forecast.wind.speed;

        pression += forecast.main.pressure;

        visibilite += forecast.visibility;

        ressenti += forecast.main.feels_like;

    }


    const nombre =
        previsionsJour.length;


    // =====================================================
    // METTRE À JOUR LA FICHE
    // =====================================================

    document.getElementById(
        "condition-humidity"
    ).textContent =
        Math.round(
            humidite / nombre
        ) + "%";


    document.getElementById(
        "condition-wind"
    ).textContent =
        (
            vent / nombre * 3.6
        ).toFixed(1) + " km/h";


    document.getElementById(
        "condition-pressure"
    ).textContent =
        Math.round(
            pression / nombre
        ) + " hPa";


    document.getElementById(
        "condition-visibility"
    ).textContent =
        (
            visibilite / nombre / 1000
        ).toFixed(1) + " km";


    document.getElementById(
        "condition-feels-like"
    ).textContent =
        Math.round(
            ressenti / nombre
        ) + "°C";
}

// =====================================================
    // CARTE MÉTÉO
    // =====================================================

    const boutonsCarte =
        document.querySelectorAll(
            ".prevision-map-filters .map-filter"
        );
    const previsionMap =
    document.getElementById("prevision-map");
    // Récupérer les coordonnées de la ville
async function initialiserCarte() {

    const data = await getWeather(villePrevision);

    const latitude = data.coord.lat;
    const longitude = data.coord.lon;

    console.log("Latitude :", latitude);
    console.log("Longitude :", longitude);

    const map = L.map("prevision-map").setView(
    [latitude, longitude],
    10
);
    L.tileLayer(
    `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attribution/">CARTO</a>',
        maxZoom: 20
    }
).addTo(map);

    const marker = L.marker(
    [latitude, longitude]
).addTo(map);

    marker.bindPopup(
    `<strong>${data.name}</strong>`
).openPopup();


    const temperatureLayer = L.tileLayer(
    `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
    {
        opacity: 0.6
    }
).addTo(map);

    const pluieLayer = L.tileLayer(
    `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
    {
        opacity: 0.6
    }
);

const nuagesLayer = L.tileLayer(
    `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
    {
        opacity: 0.6
    }
);

const ventLayer = L.tileLayer(
    `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
    {
        opacity: 0.6
    }
);
// =====================================================
// CHANGER DE COUCHE AVEC LES BOUTONS
// =====================================================

boutonsCarte.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Supprimer les couches météo actuellement affichées
        map.removeLayer(temperatureLayer);
        map.removeLayer(pluieLayer);
        map.removeLayer(nuagesLayer);
        map.removeLayer(ventLayer);


        // Retirer active de tous les boutons
        boutonsCarte.forEach(function(b) {
            b.classList.remove("active");
        });


        // Activer le bouton cliqué
        bouton.classList.add("active");


        // Afficher la bonne couche
        if (bouton.textContent.trim() === "Température") {
            temperatureLayer.addTo(map);
        }

        else if (bouton.textContent.trim() === "Pluie") {
            pluieLayer.addTo(map);
        }

        else if (bouton.textContent.trim() === "Nuages") {
            nuagesLayer.addTo(map);
        }

        else if (bouton.textContent.trim() === "Vent") {
            ventLayer.addTo(map);
        }

    });

});
}
initialiserCarte();
}

// =====================================================
// CARTE.HTML
// =====================================================

const carteMapElement =
    document.getElementById("carte-weather-map");

if (carteMapElement) {

    const carteMapFilters =
        document.querySelectorAll(
            ".carte-map-filter"
        );


    // =========================
    // VILLE ACTUELLE
    // =========================

    const villeCarte =
        localStorage.getItem("villeActuelle") ||
        localStorage.getItem("villeRecherchee") ||
        "Angers";


    let carte = null;
    let carteMarqueur = null;
    // =========================
    // RECHERCHE D'UNE VILLE
    // =========================

    const carteSearchForm =
        document.getElementById("carte-search-form");

    const carteCitySearch =
        document.getElementById("carte-city-search");

    // =========================
    // INITIALISER LA CARTE
    // =========================

    async function initialiserCarteMeteo() {

        try {

            const data =
                await getWeather(villeCarte);


            // Coordonnées

            const latitude =
                data.coord.lat;

            const longitude =
                data.coord.lon;


            // Créer la carte

            carte =
                L.map("carte-weather-map").setView(
                    [latitude, longitude],
                    8
                );


            // Fond CARTO

L.tileLayer(
    `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attribution/">CARTO</a>',
        maxZoom: 20
    }
).addTo(carte);


            // =========================
            // MARQUEUR
            // =========================

            carteMarqueur =
                L.marker(
                    [latitude, longitude]
                ).addTo(carte);


            carteMarqueur.bindPopup(
                `<strong>${data.name}</strong>`
            ).openPopup();


            // =========================
            // COUCHES MÉTÉO
            // =========================

            const temperatureLayer =
                L.tileLayer(
                    `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
                    {
                        opacity: 0.9
                    }
                );


            const precipitationLayer =
                L.tileLayer(
                    `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
                    {
                        opacity: 0.95
                    }
                );


            const nuagesLayer =
                L.tileLayer(
                    `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
                    {
                        opacity: 0.8
                    }
                );


            const ventLayer =
                L.tileLayer(
                    `https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
                    {
                        opacity: 0.95
                    }
                );


            const pressionLayer =
                L.tileLayer(
                    `https://tile.openweathermap.org/map/pressure_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
                    {
                        opacity: 0.85
                    }
                );


            // Température affichée par défaut

            temperatureLayer.addTo(carte);


            // =========================
            // INFORMATIONS DE LA VILLE
            // =========================

            document.getElementById(
                "carte-city"
            ).textContent =
                data.name;


            document.getElementById(
                "carte-temperature"
            ).textContent =
                Math.round(data.main.temp) + "°C";


            document.getElementById(
                "carte-description"
            ).textContent =
                data.weather[0].description;


            document.getElementById(
                "carte-wind"
            ).textContent =
                (data.wind.speed * 3.6).toFixed(1)
                + " km/h";


            // =========================
            // CHANGEMENT DE COUCHE
            // =========================

            carteMapFilters.forEach(
                function(bouton) {

                    bouton.addEventListener(
                        "click",
                        function() {

                            // Retirer toutes les couches

                            carte.removeLayer(
                                temperatureLayer
                            );

                            carte.removeLayer(
                                precipitationLayer
                            );

                            carte.removeLayer(
                                nuagesLayer
                            );

                            carte.removeLayer(
                                ventLayer
                            );

                            carte.removeLayer(
                                pressionLayer
                            );


                            // Retirer active

                            carteMapFilters.forEach(
                                function(b) {

                                    b.classList.remove(
                                        "active"
                                    );

                                }
                            );


                            // Activer le bouton

                            bouton.classList.add(
                                "active"
                            );


                            // Ajouter la couche choisie

                            const layer =
                                bouton.dataset.layer;


                            if (
                                layer ===
                                "temperature"
                            ) {

                                temperatureLayer.addTo(
                                    carte
                                );

                            }

                            else if (
                                layer ===
                                "precipitation"
                            ) {

                                precipitationLayer.addTo(
                                    carte
                                );

                            }

                            else if (
                                layer ===
                                "clouds"
                            ) {

                                nuagesLayer.addTo(
                                    carte
                                );

                            }

                            else if (
                                layer ===
                                "wind"
                            ) {

                                ventLayer.addTo(
                                    carte
                                );

                            }

                            else if (
                                layer ===
                                "pressure"
                            ) {

                                pressionLayer.addTo(
                                    carte
                                );

                            }

                        }
                    );

                }
            );


        }

        catch (error) {

            console.error(
                "Erreur lors de l'initialisation de la carte :",
                error
            );

        }

    }


    // Lancer la carte

    // Lancer la carte

initialiserCarteMeteo();


// =====================================================
// RECHERCHE D'UNE VILLE SUR LA CARTE
// =====================================================

if (carteSearchForm && carteCitySearch) {

    carteSearchForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const villeRecherchee =
                carteCitySearch.value.trim();

            if (villeRecherchee === "") {
                return;
            }

            try {

                // Récupérer la météo de la ville recherchée
                const data =
                    await getWeather(villeRecherchee);

                // Vérifier si la ville existe
                if (data.cod !== 200) {

                    alert("Ville introuvable.");

                    return;
                }


                // Sauvegarder la ville
                localStorage.setItem(
                    "villeActuelle",
                    data.name
                );

                localStorage.setItem(
                    "villeRecherchee",
                    data.name
                );


                // Récupérer les coordonnées
                const latitude =
                    data.coord.lat;

                const longitude =
                    data.coord.lon;


                // Déplacer la carte
                carte.setView(
                    [latitude, longitude],
                    8
                );


                // Supprimer l'ancien marqueur
                if (carteMarqueur) {

                    carte.removeLayer(
                        carteMarqueur
                    );

                }


                // Créer le nouveau marqueur
                carteMarqueur =
                    L.marker(
                        [latitude, longitude]
                    ).addTo(carte);


                carteMarqueur.bindPopup(
                    `<strong>${data.name}</strong>`
                ).openPopup();


                // Mettre à jour les informations
                document.getElementById(
                    "carte-city"
                ).textContent =
                    data.name;


                document.getElementById(
                    "carte-temperature"
                ).textContent =
                    Math.round(data.main.temp) + "°C";


                document.getElementById(
                    "carte-description"
                ).textContent =
                    data.weather[0].description;


                document.getElementById(
                    "carte-wind"
                ).textContent =
                    (
                        data.wind.speed * 3.6
                    ).toFixed(1) + " km/h";


                // Vider la barre de recherche
                carteCitySearch.value = "";


            } catch (error) {

                console.error(
                    "Erreur lors de la recherche de la ville :",
                    error
                );

                alert(
                    "Une erreur est survenue lors de la recherche."
                );

            }

        }
    );

}

}


// =====================================================
// PAGE FAVORIS
// =====================================================

const favorisPage =
    document.querySelector(".favoris-page");

if (favorisPage) {

    // =====================================================
    // ÉLÉMENTS HTML
    // =====================================================

    const favoritesContainer =
        document.getElementById("favorites-container");

    const favoritesEmpty =
        document.getElementById("favorites-empty");

    const addCityButton =
        document.getElementById("add-city-button");

    const addCityCard =
        document.getElementById("add-city-card");

    const emptyAddCityButton =
        document.getElementById("empty-add-city-button");

    const favorisSearchSection =
        document.getElementById("favoris-search-section");

    const favorisSearchForm =
        document.getElementById("favoris-search-form");

    const favorisCitySearch =
        document.getElementById("favoris-city-search");


    // =====================================================
    // RÉCUPÉRER LES FAVORIS
    // =====================================================

    function obtenirFavoris() {

        const favoris =
            localStorage.getItem("weatherFavorites");

        if (!favoris) {
            return [];
        }

        try {

            return JSON.parse(favoris);

        } catch (error) {

            console.error(
                "Erreur lors de la lecture des favoris :",
                error
            );

            return [];
        }
    }


    // =====================================================
    // SAUVEGARDER LES FAVORIS
    // =====================================================

    function sauvegarderFavoris(favoris) {

        localStorage.setItem(
            "weatherFavorites",
            JSON.stringify(favoris)
        );

    }


    // =====================================================
    // AFFICHER / CACHER LA RECHERCHE
    // =====================================================

    function afficherRechercheFavoris() {

        if (!favorisSearchSection) {
            return;
        }

        favorisSearchSection.classList.remove("hidden");

        if (favorisCitySearch) {
            favorisCitySearch.focus();
        }

    }


    // =====================================================
    // BOUTONS "AJOUTER UNE VILLE"
    // =====================================================

    if (addCityButton) {

        addCityButton.addEventListener(
            "click",
            function() {

                afficherRechercheFavoris();

            }
        );

    }


    if (addCityCard) {

        addCityCard.addEventListener(
            "click",
            function() {

                afficherRechercheFavoris();

            }
        );

    }


    if (emptyAddCityButton) {

        emptyAddCityButton.addEventListener(
            "click",
            function() {

                afficherRechercheFavoris();

            }
        );

    }


    // =====================================================
    // AJOUTER UNE VILLE AUX FAVORIS
    // =====================================================

    function ajouterFavori(data) {

        const favoris =
            obtenirFavoris();


        // Vérifier si la ville existe déjà

        const dejaFavorite =
            favoris.some(
                function(favori) {

                    return (
                        favori.name.toLowerCase() ===
                        data.name.toLowerCase()
                    );

                }
            );


        if (dejaFavorite) {

            alert(
                data.name + " est déjà dans vos favoris."
            );

            return;

        }


        // Créer l'objet de la ville

        const nouveauFavori = {

            name: data.name,

            country: data.sys.country,

            latitude: data.coord.lat,

            longitude: data.coord.lon

        };


        favoris.push(
            nouveauFavori
        );


        sauvegarderFavoris(
            favoris
        );


        // Réafficher les cartes

        afficherFavoris();

    }


    // =====================================================
    // SUPPRIMER UNE VILLE DES FAVORIS
    // =====================================================

    function supprimerFavori(nomVille) {

        let favoris =
            obtenirFavoris();


        favoris =
            favoris.filter(
                function(favori) {

                    return (
                        favori.name.toLowerCase() !==
                        nomVille.toLowerCase()
                    );

                }
            );


        sauvegarderFavoris(
            favoris
        );


        afficherFavoris();

    }


    // =====================================================
    // CRÉER UNE CARTE FAVORI
    // =====================================================

    async function creerCarteFavori(favori) {

        try {

            // Récupérer la météo actuelle

            const data =
                await getWeather(
                    favori.name
                );


            if (data.cod !== 200) {
                return;
            }


            const card =
                document.createElement("article");


            card.classList.add(
                "favorite-card"
            );


            // -------------------------------------------------
            // DONNÉES MÉTÉO
            // -------------------------------------------------

            const temperature =
                Math.round(
                    data.main.temp
                );


            const temperatureMin =
                Math.round(
                    data.main.temp_min
                );


            const temperatureMax =
                Math.round(
                    data.main.temp_max
                );


            const vent =
                (
                    data.wind.speed * 3.6
                ).toFixed(1);


            const humidite =
                data.main.humidity;


            const description =
                data.weather[0].description;


            const weather =
                data.weather[0].main;


            const icon =
                getWeatherIcon(
                    weather,
                    data.weather[0].icon
                );


            const pays =
                obtenirNomPays(
                    data.sys.country
                );


            // -------------------------------------------------
            // CONTENU DE LA CARTE
            // -------------------------------------------------

            card.innerHTML = `

                <div class="favorite-card-header">

                    <div>

                        <h3>
                            ${data.name}
                        </h3>

                        <span class="favorite-country">
                            ${pays}
                        </span>

                    </div>


                    <div class="favorite-card-actions">

                        <button
                            type="button"
                            class="favorite-remove"
                            aria-label="Retirer ${data.name} des favoris"
                        >
                            ♥
                        </button>

                    </div>

                </div>


                <div class="favorite-card-weather">

                    <img
                        class="favorite-weather-icon"
                        src="${icon}"
                        alt="${description}"
                    >


                    <div class="favorite-temperature">

                        <strong>
                            ${temperature}°C
                        </strong>

                        <span>
                            ${description}
                        </span>

                    </div>

                </div>


                <div class="favorite-card-details">

                    <span>
                        ${temperatureMin}°C /
                        ${temperatureMax}°C
                    </span>

                    <span>
                        ${vent} km/h
                    </span>

                    <span>
                        ${humidite}%
                    </span>

                </div>

            `;


            // =================================================
            // BOUTON SUPPRIMER
            // =================================================

            const removeButton =
                card.querySelector(
                    ".favorite-remove"
                );


            removeButton.addEventListener(
                "click",
                function(event) {

                    // Empêcher l'ouverture des prévisions

                    event.stopPropagation();


                    supprimerFavori(
                        data.name
                    );

                }
            );


            // =================================================
            // CLIQUER SUR LA CARTE
            // =================================================

            card.addEventListener(
                "click",
                function() {

                    localStorage.setItem(
                        "villeActuelle",
                        data.name
                    );


                    localStorage.setItem(
                        "villeRecherchee",
                        data.name
                    );


                    window.location.href =
                        "previsions.html";

                }
            );


            return card;


        } catch (error) {

            console.error(
                "Erreur lors de la création de la carte :",
                error
            );

            return null;

        }

    }


    // =====================================================
    // AFFICHER TOUS LES FAVORIS
    // =====================================================

    async function afficherFavoris() {

        if (!favoritesContainer) {
            return;
        }


        const favoris =
            obtenirFavoris();


        // Vider les anciennes cartes

        favoritesContainer
            .querySelectorAll(".favorite-card")
            .forEach(function(card) {
            card.remove();
    });


        // =================================================
        // AUCUN FAVORI
        // =================================================

        if (favoris.length === 0) {

            favoritesEmpty.classList.remove(
                "hidden"
            );


            if (addCityCard) {

                addCityCard.classList.add(
                    "hidden"
                );

            }


            return;

        }


        // =================================================
        // AU MOINS UN FAVORI
        // =================================================

        favoritesEmpty.classList.add(
            "hidden"
        );


        if (addCityCard) {

            addCityCard.classList.remove(
                "hidden"
            );

        }


        // =================================================
        // CRÉER LES CARTES
        // =================================================

        for (const favori of favoris) {

            const card =
                await creerCarteFavori(
                    favori
                );


            if (card) {

                favoritesContainer.appendChild(
                    card
                );

            }

        }

    }


    // =====================================================
    // RECHERCHER UNE VILLE DEPUIS FAVORIS
    // =====================================================

    if (
        favorisSearchForm &&
        favorisCitySearch
    ) {

        favorisSearchForm.addEventListener(
            "submit",
            async function(event) {

                event.preventDefault();


                const ville =
                    favorisCitySearch.value.trim();


                if (ville === "") {
                    return;
                }


                try {

                    // Rechercher la ville avec OpenWeather

                    const data =
                        await getWeather(
                            ville
                        );


                    // Vérifier si la ville existe

                    if (
                        data.cod !== 200
                    ) {

                        alert(
                            "Ville introuvable."
                        );

                        return;

                    }


                    // Ajouter automatiquement
                    // la ville aux favoris

                    ajouterFavori(
                        data
                    );


                    // Vider la recherche

                    favorisCitySearch.value = "";


                } catch (error) {

                    console.error(
                        "Erreur lors de la recherche :",
                        error
                    );


                    alert(
                        "Une erreur est survenue lors de la recherche."
                    );

                }

            }
        );

    }


    // =====================================================
    // AFFICHER LES FAVORIS AU CHARGEMENT
    // =====================================================

    afficherFavoris();

}

// =====================================================
// BOUTON FAVORI - PAGE PRÉVISIONS
// =====================================================

const previsionFavoriteButton =
    document.getElementById("prevision-favorite-button");

if (previsionFavoriteButton) {

    const previsionFavoriteIcon =
        document.getElementById("prevision-favorite-icon");

    const previsionFavoriteText =
        document.getElementById("prevision-favorite-text");








    // =====================================================
    // RÉCUPÉRER LES FAVORIS
    // =====================================================

    function obtenirFavorisPrevision() {

        const favoris =
            localStorage.getItem("weatherFavorites");

        if (!favoris) {
            return [];
        }

        try {

            return JSON.parse(favoris);

        } catch (error) {

            console.error(
                "Erreur lors de la lecture des favoris :",
                error
            );

            return [];
        }
    }


    // =====================================================
    // SAUVEGARDER LES FAVORIS
    // =====================================================

    function sauvegarderFavorisPrevision(favoris) {

        localStorage.setItem(
            "weatherFavorites",
            JSON.stringify(favoris)
        );

    }


    // =====================================================
    // METTRE À JOUR L'AFFICHAGE DU BOUTON
    // =====================================================

    function mettreAJourBoutonFavori() {

        const ville =
            localStorage.getItem("villeRecherchee") ||
            "Angers";


        const favoris =
            obtenirFavorisPrevision();


        const estFavorite =
            favoris.some(
                function(favori) {

                    return (
                        favori.name.toLowerCase() ===
                        ville.toLowerCase()
                    );

                }
            );


        if (estFavorite) {

            previsionFavoriteIcon.textContent = "♥";

            previsionFavoriteText.textContent =
                "Dans vos favoris";

        } else {

            previsionFavoriteIcon.textContent = "♡";

            previsionFavoriteText.textContent =
                "Ajouter aux favoris";

        }

    }


    // =====================================================
    // CLIQUER SUR LE BOUTON
    // =====================================================

    previsionFavoriteButton.addEventListener(
        "click",
        async function() {

            const ville =
                localStorage.getItem("villeRecherchee") ||
                "Angers";


            try {

                // Récupérer les données de la ville

                const data =
                    await getWeather(ville);


                if (data.cod !== 200) {

                    alert(
                        "Impossible de récupérer cette ville."
                    );

                    return;

                }


                let favoris =
                    obtenirFavorisPrevision();


                const index =
                    favoris.findIndex(
                        function(favori) {

                            return (
                                favori.name.toLowerCase() ===
                                data.name.toLowerCase()
                            );

                        }
                    );


                // =================================================
                // SI LA VILLE EST DÉJÀ FAVORITE → SUPPRIMER
                // =================================================

                if (index !== -1) {

                    favoris.splice(
                        index,
                        1
                    );


                    sauvegarderFavorisPrevision(
                        favoris
                    );


                }

                // =================================================
                // SINON → AJOUTER
                // =================================================

                else {

                    const nouveauFavori = {

                        name: data.name,

                        country: data.sys.country,

                        latitude: data.coord.lat,

                        longitude: data.coord.lon

                    };


                    favoris.push(
                        nouveauFavori
                    );


                    sauvegarderFavorisPrevision(
                        favoris
                    );

                }


                // Mettre à jour le bouton

                mettreAJourBoutonFavori();


            } catch (error) {

                console.error(
                    "Erreur lors de la gestion du favori :",
                    error
                );

                alert(
                    "Une erreur est survenue."
                );

            }

        }
    );


    // =====================================================
    // INITIALISER LE BOUTON
    // =====================================================

    mettreAJourBoutonFavori();

}


/* =====================================================
   ALERTES METEO
===================================================== */

const alertForm = document.getElementById("alert-create-form");

if (alertForm) {



    // =====================================================
// ALERTE VUE PAR L'UTILISATEUR
// =====================================================

localStorage.setItem("weatherAlertsSeen", "true");



    const alertsContainer =
        document.getElementById("alerts-container");

    const alertsEmpty =
        document.getElementById("alerts-empty");

    let alerts =
        JSON.parse(
            localStorage.getItem("weatherAlerts")
        ) || [];


    /* =====================================================
       SAUVEGARDER LES ALERTES
    ===================================================== */

    function saveAlerts() {

        localStorage.setItem(
            "weatherAlerts",
            JSON.stringify(alerts)
        );

    }


    /* =====================================================
       CRÉER UNE ALERTE
    ===================================================== */

    alertForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            const city =
                document
                    .getElementById("alert-city")
                    .value
                    .trim();

            const type =
                document
                    .getElementById("alert-type")
                    .value;

            const condition =
                document
                    .getElementById("alert-condition")
                    .value;

            const value =
                Number(
                    document
                        .getElementById("alert-value")
                        .value
                );


            if (!city || isNaN(value)) {
                return;
            }


            try {

                // Vérifier que la ville existe
                const data =
                    await getWeather(city);


                if (data.cod !== 200) {

                    alert("Ville introuvable.");

                    return;

                }


                const nouvelleAlerte = {

                    id: Date.now(),

                    city: data.name,

                    type: type,

                    condition: condition,

                    value: value,

                    active: true,

                    createdAt:
                        new Date()
                            .toLocaleString("fr-FR")

                };


                alerts.push(
                    nouvelleAlerte
                );


                saveAlerts();


                alertForm.reset();


                // Vérifier immédiatement
                await verifierToutesLesAlertes();


                renderAlerts();


            } catch (error) {

                console.error(
                    "Erreur lors de la création de l'alerte :",
                    error
                );

                alert(
                    "Impossible de récupérer la météo de cette ville."
                );

            }

        }
    );


    /* =====================================================
       VÉRIFIER UNE ALERTE
    ===================================================== */

    async function verifierAlerte(alert) {

        if (!alert.active) {

            return {
                triggered: false,
                currentValue: null
            };

        }


        try {

            const data =
                await getWeather(alert.city);


            if (data.cod !== 200) {

                return {
                    triggered: false,
                    currentValue: null
                };

            }


            /* =============================================
               TEMPÉRATURE
            ============================================= */

            if (alert.type === "temperature") {

                const temperature =
                    data.main.temp;


                const triggered =
                    alert.condition === "below"
                        ? temperature < alert.value
                        : temperature > alert.value;


                return {
                    triggered: triggered,
                    currentValue: temperature
                };

            }


            /* =============================================
               PRÉCIPITATIONS
            ============================================= */

            if (alert.type === "precipitation") {

                const precipitation =
                    data.rain && data.rain["1h"]
                        ? data.rain["1h"]
                        : 0;


                const triggered =
                    alert.condition === "below"
                        ? precipitation < alert.value
                        : precipitation > alert.value;


                return {
                    triggered: triggered,
                    currentValue: precipitation
                };

            }


            /* =============================================
               VENT
            ============================================= */

            if (alert.type === "wind") {

                const wind =
                    data.wind.speed * 3.6;


                const triggered =
                    alert.condition === "below"
                        ? wind < alert.value
                        : wind > alert.value;


                return {
                    triggered: triggered,
                    currentValue: wind
                };

            }


            /* =============================================
               CHALEUR
            ============================================= */

            if (alert.type === "heat") {

                const temperature =
                    data.main.temp;


                const triggered =
                    alert.condition === "below"
                        ? temperature < alert.value
                        : temperature > alert.value;


                return {
                    triggered: triggered,
                    currentValue: temperature
                };

            }


            /* =============================================
               NEIGE
            ============================================= */

            if (alert.type === "snow") {

                const neige =
                    data.weather[0].main === "Snow";


                return {
                    triggered: neige,
                    currentValue: neige
                        ? "Neige détectée"
                        : "Pas de neige"
                };

            }


            /* =============================================
               ORAGE
            ============================================= */

            if (alert.type === "storm") {

                const orage =
                    data.weather[0].main === "Thunderstorm";


                return {
                    triggered: orage,
                    currentValue: orage
                        ? "Orage détecté"
                        : "Pas d'orage"
                };

            }


        } catch (error) {

            console.error(
                "Erreur lors de la vérification de l'alerte :",
                error
            );

        }


        return {
            triggered: false,
            currentValue: null
        };

    }


    /* =====================================================
       VÉRIFIER TOUTES LES ALERTES
    ===================================================== */

    async function verifierToutesLesAlertes() {

        for (const alert of alerts) {

            if (!alert.active) {
                continue;
            }

const resultat =
    await verifierAlerte(alert);

// Si l'alerte vient juste de se déclencher
if (resultat.triggered && !alert.triggered) {
    localStorage.setItem(
        "weatherAlertsSeen",
        "false"
    );
}

alert.triggered =
    resultat.triggered;

alert.currentValue =
    resultat.currentValue;

        }
        mettreAJourIndicateurAlertes();

    }
        // =====================================================
    // INDICATEUR ROUGE DES ALERTES
    // =====================================================

    function mettreAJourIndicateurAlertes() {

        const lienAlertes =
            document.querySelector('a[href="alerte.html"]');

        if (!lienAlertes) {
            return;
        }

        const alerteDeclenchee =
    alerts.some(function(alert) {
        return alert.active && alert.triggered;
    });

    const alertesVues =
    localStorage.getItem("weatherAlertsSeen") === "true";

    if (alerteDeclenchee && !alertesVues) {
    lienAlertes.classList.add("alert-nav-triggered");
    } else {
    lienAlertes.classList.remove("alert-nav-triggered");
    }
    }

    /* =====================================================
       AFFICHER LES ALERTES
    ===================================================== */

    function renderAlerts() {

        alertsContainer.innerHTML = "";


        if (alerts.length === 0) {

            alertsEmpty.style.display = "block";

            return;

        }


        alertsEmpty.style.display = "none";


        alerts.forEach(function(alert) {

            const card =
                document.createElement("div");


            card.className =
                "alert-card";


            let valeurActuelle = "";


            if (alert.currentValue !== null &&
                alert.currentValue !== undefined) {

                if (
                    alert.type === "temperature" ||
                    alert.type === "heat"
                ) {

                    valeurActuelle =
                        Math.round(
                            alert.currentValue
                        ) + " °C";

                }

                else if (
                    alert.type === "precipitation"
                ) {

                    valeurActuelle =
                        alert.currentValue.toFixed(1)
                        + " mm";

                }

                else if (
                    alert.type === "wind"
                ) {

                    valeurActuelle =
                        alert.currentValue.toFixed(1)
                        + " km/h";

                }

                else {

                    valeurActuelle =
                        alert.currentValue;

                }

            }


            let statusHTML = "";


            if (!alert.active) {

                statusHTML = `
                    <span class="alert-status-inactive">
                        Inactive
                    </span>
                `;

            }

            else if (alert.triggered) {

                statusHTML = `
                    <span class="alert-status-triggered">
                        Condition atteinte
                    </span>
                `;

            }

            else {

                statusHTML = `
                    <span class="alert-status-active">
                        Active
                    </span>
                `;

            }


            card.innerHTML = `

                <div class="alert-card-top">

                    <div>

                        <h4>
                            ${alert.city}
                        </h4>

                        <p>
                            ${getType(alert.type)}
                            ${getCondition(alert.condition)}
                            ${alert.value}
                            ${getUnit(alert.type)}
                        </p>

                    </div>

                    ${statusHTML}

                </div>


                ${
                    valeurActuelle
                        ? `
                            <div class="alert-current-value">
                                Météo actuelle :
                                <strong>
                                    ${valeurActuelle}
                                </strong>
                            </div>
                          `
                        : ""
                }


                <div class="alert-card-bottom">

                    <small>
                        Créée : ${alert.createdAt}
                    </small>


                    <div class="alert-actions">

                        <button
                            class="toggle-alert"
                            data-id="${alert.id}"
                        >
                            ${
                                alert.active
                                    ? "Désactiver"
                                    : "Activer"
                            }
                        </button>


                        <button
                            class="delete-alert"
                            data-id="${alert.id}"
                        >
                            Supprimer
                        </button>

                    </div>

                </div>

            `;


            alertsContainer.appendChild(card);

        });

    }


    /* =====================================================
       ACTIVER / DÉSACTIVER / SUPPRIMER
    ===================================================== */

    alertsContainer.addEventListener(
        "click",
        async function(event) {

            const id =
                Number(
                    event.target.dataset.id
                );


            /* SUPPRIMER */

            if (
                event.target.classList.contains(
                    "delete-alert"
                )
            ) {

                alerts =
                    alerts.filter(
                        function(alert) {
                            return alert.id !== id;
                        }
                    );


                saveAlerts();

                renderAlerts();

            }


            /* ACTIVER / DÉSACTIVER */

            if (
                event.target.classList.contains(
                    "toggle-alert"
                )
            ) {

                const alert =
                    alerts.find(
                        function(alert) {
                            return alert.id === id;
                        }
                    );


                if (!alert) {
                    return;
                }


                alert.active =
                    !alert.active;


                if (alert.active) {

                    const resultat =
    await verifierAlerte(alert);

alert.triggered =
    resultat.triggered;

alert.currentValue =
    resultat.currentValue;

                }


                saveAlerts();

                renderAlerts();

            }

        }
    );


    /* =====================================================
       TEXTE DES TYPES
    ===================================================== */

    function getType(type) {

        const types = {

            temperature: "Température",

            precipitation:
                "Précipitations",

            wind: "Vent",

            heat: "Chaleur",

            snow: "Neige",

            storm: "Orage"

        };


        return types[type];

    }


    /* =====================================================
       TEXTE DES CONDITIONS
    ===================================================== */

    function getCondition(condition) {

        return condition === "above"
            ? "supérieure à"
            : "inférieure à";

    }


    /* =====================================================
       UNITÉS
    ===================================================== */

    function getUnit(type) {

        if (
            type === "temperature" ||
            type === "heat"
        ) {

            return " °C";

        }


        if (type === "wind") {

            return " km/h";

        }


        if (type === "precipitation") {

            return " mm";

        }


        return "";

    }


    /* =====================================================
       INITIALISATION
    ===================================================== */

    async function initialiserAlertes() {

        await verifierToutesLesAlertes();

        mettreAJourIndicateurAlertes();

        renderAlerts();

    }


    initialiserAlertes();


    /* =====================================================
       ACTUALISATION AUTOMATIQUE
    ===================================================== */

    setInterval(
        async function() {

            await verifierToutesLesAlertes();

            mettreAJourIndicateurAlertes();

            renderAlerts();
        },
        10 * 60 * 1000
    );

}