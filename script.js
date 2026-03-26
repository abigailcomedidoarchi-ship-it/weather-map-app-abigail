const weatherKey = 'a9e4e3e87a44f71b14189e440fcc6be0';
let map;
let marker;

// Initialize the map (defaults to Davao City)
function initMap(lat = 7.0707, lng = 125.6087) {
    const coords = { lat: lat, lng: lng };
    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: coords,
    });
    marker = new google.maps.Marker({
        position: coords,
        map: map,
    });
}

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const errorDiv = document.getElementById('error-message');
    
    if (!city) return alert("Please enter a city name");

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherKey}&units=metric`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        errorDiv.classList.add('hidden');

        // Update Weather UI
        document.getElementById('cityName').innerText = `City: ${data.name}`;
        document.getElementById('temp').innerText = `Temperature: ${data.main.temp}°C`;
        document.getElementById('desc').innerText = `Description: ${data.weather[0].description}`;

        // Update Map Location
        const newCoords = { lat: data.coord.lat, lng: data.coord.lon };
        map.setCenter(newCoords);
        marker.setPosition(newCoords);

    } catch (error) {
        errorDiv.classList.remove('hidden');
        console.error("Error fetching data:", error);
    }
}

document.getElementById('searchBtn').addEventListener('click', getWeather);