from fastapi import FastAPI
from dotenv import load_dotenv
import os
import requests
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from fastapi import HTTPException
load_dotenv()
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")
CARTO_API_KEY = os.getenv("CARTO_API_KEY")
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def accueil():
    cle = OPENWEATHER_API_KEY
    if cle:
        return {"message": "La clé OpenWeather est bien chargée !"}
    else:
        return {"message": "La clé OpenWeather n'est pas trouvée."}


@app.get("/weather")
def meteo(city: str):
    cle = OPENWEATHER_API_KEY

    url = "https://api.openweathermap.org/data/2.5/weather"

    params = {
        "q": city,
        "appid": cle,
        "units": "metric",
        "lang": "fr"
    }

    reponse = requests.get(url, params=params)

    donnees = reponse.json()

    return {
    "cod": 200,
    "coord": {
        "lat": donnees["coord"]["lat"],
        "lon": donnees["coord"]["lon"]
    },
    "weather": [
        {
            "main": donnees["weather"][0]["main"],
            "description": donnees["weather"][0]["description"],
            "icon": donnees["weather"][0]["icon"]
        }
    ],
    "main": {
        "temp": donnees["main"]["temp"],
        "feels_like": donnees["main"]["feels_like"],
        "pressure": donnees["main"]["pressure"],
        "humidity": donnees["main"]["humidity"],
        "temp_min": donnees["main"]["temp_min"],
        "temp_max": donnees["main"]["temp_max"]
    },
    "visibility": donnees["visibility"],
    "wind": {
        "speed": donnees["wind"]["speed"]
    },
    "dt": donnees["dt"],
    "sys": {
        "country": donnees["sys"]["country"]
    },
    "name": donnees["name"]
}

@app.get("/forecast")
def previsions(city: str):
    cle = OPENWEATHER_API_KEY

    url = "https://api.openweathermap.org/data/2.5/forecast"

    params = {
        "q": city,
        "appid": cle,
        "units": "metric",
        "lang": "fr"
    }

    reponse = requests.get(url, params=params)
    donnees = reponse.json()

    return donnees

@app.get("/weather-position")
def meteo_position(lat: float, lon: float):
    cle = OPENWEATHER_API_KEY

    url = "https://api.openweathermap.org/data/2.5/weather"

    params = {
        "lat": lat,
        "lon": lon,
        "appid": cle,
        "units": "metric",
        "lang": "fr"
    }

    reponse = requests.get(url, params=params)
    donnees = reponse.json()

    return donnees

@app.get("/carto/{z}/{x}/{y}.png")
def carto_tiles(z: int, x: int, y: int):

    if not CARTO_API_KEY:
        raise HTTPException(status_code=500, detail="Clé CARTO manquante")

    url = f"https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png"

    reponse = requests.get(
        url,
        params={"key": CARTO_API_KEY},
        timeout=15
    )

    if reponse.status_code != 200:
        raise HTTPException(status_code=reponse.status_code, detail="Erreur CARTO")

    return Response(
        content=reponse.content,
        media_type="image/png"
    )



@app.get("/weather-map/{layer}/{z}/{x}/{y}.png")
def weather_map(layer: str, z: int, x: int, y: int):

    couches_autorisees = [
        "temp_new",
        "precipitation_new",
        "clouds_new",
        "wind_new",
        "pressure_new"
    ]

    if layer not in couches_autorisees:
        raise HTTPException(
            status_code=400,
            detail="Couche météo invalide"
        )

    url = f"https://tile.openweathermap.org/map/{layer}/{z}/{x}/{y}.png"

    reponse = requests.get(
        url,
        params={"appid": OPENWEATHER_API_KEY},
        timeout=15
    )

    if reponse.status_code != 200:
        raise HTTPException(
            status_code=reponse.status_code,
            detail="Erreur OpenWeather"
        )

    return Response(
        content=reponse.content,
        media_type="image/png"
    )