const btn = document.getElementById("btn");
const input = document.getElementById("cityname");

   const output=document.getElementById("output");
    const city1=document.getElementById('city1');
    const country=document.getElementById('countrycode');
    const temp= document.getElementById("temp");
    const wd=document.getElementById("weatherdescription");
    const humi=document.getElementById("humidity");
    const wind=document.getElementById("windspeed");


function renderData(wdata){

    output.classList.remove("hidden");

    city1.textContent = "📍 " + wdata.name;
    country.textContent = wdata.sys.country;

    temp.textContent = "🌡 " + Math.round(wdata.main.temp - 273.15) + "°C";

    wd.textContent = "☁ " + wdata.weather[0].description;

    humi.textContent = "💧 Humidity : " + wdata.main.humidity + "%";

    wind.textContent = "🌬 Wind Speed : " + wdata.wind.speed + " m/s";
}

btn.addEventListener("click", async () => {
    try {
        const ct = input.value;

        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ct}&appid=8276ad4a1fefdba7d7570c7f9e3b1d61`);

        if (!res.ok) {
            throw new Error("HTTP Network Error...");
        }

        const data = await res.json();

        console.log(data);
        renderData(data);

    } catch (err) {
        console.log(err);
        
    }
});