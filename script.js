window.addEventListener('DOMContentLoaded', (event) => {
    // Замените 'YOUR_API_KEY' на ваш собственный API-ключ OpenWeatherMap
    const apiKey = '613d552a1c1fcdc72ed0d9db62b4182b';

    // Замените 'CITY_NAME' на название города, для которого вы хотите получить прогноз погоды
    const city = 'odesa';
    const weatherElement = document.getElementById('weather');
    const iconw = document.getElementById('img');
    const cit = document.getElementById('city');
    const srise = document.getElementById('sunrise');
    const sset = document.getElementById('sunset');
    weatherElement.innerHTML = `${city}`;
    // // Формируем URL для запроса к API OpenWeatherMap
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // Отправляем GET-запрос к API
    fetch(url).then((response) => response.json()).then((data) => {
        const ct = data; // весь объект - результат
        console.log(ct);
        weatherElement.innerHTML = `${city}`;
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const icn = data.weather[0].icon;
        console.log(data.name);

        const getSunriseTime = new Date(data.sys.sunrise * 1000);
        const SunrisefullTime = `${getSunriseTime.getHours()}: ${getSunriseTime.getMinutes()}: ${getSunriseTime.getSeconds()}`;
        console.log(getSunriseTime);
        const getSunsetTime = new Date(data.sys.sunset * 1000); // закат
        const SunsetfullTime = `${getSunsetTime.getHours()}: ${getSunsetTime.getMinutes()}: ${getSunsetTime.getSeconds()}`;
        console.log(getSunsetTime);

        cit.innerText = data.name + ", країна: " + `${data.sys.country}`;
        sset.innerText = ` Захід сонця: ${SunsetfullTime}`;
        srise.innerText=`Схід сонця: ${SunrisefullTime}`

        iconw.src = `https://openweathermap.org/img/wn/${icn}.png`
        weatherElement.innerHTML = `Поточна температура: ${temperature}°C<br>Опис: ${description}`;
    })
        .catch((error) => {
            console.error('Произошла ошибка:', error);
        });
});