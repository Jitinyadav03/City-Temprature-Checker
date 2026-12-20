async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "a3dc8429a15ae0b60ac7e9f3e7a188de";

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        let response = await fetch(url);

        let data = await response.json();

        if(data.cod == "404"){
            document.getElementById("result").innerHTML =
            "City not found";
            return;
        }

        document.getElementById("result").innerHTML =
        `
        <h2>${data.name}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].main}</p>
        `;

    }

    catch(error){
        document.getElementById("result").innerHTML =
        "Something went wrong";
    }
}