const main = document.querySelector('#weather-container');

let completeResponse;
if (localStorage.getItem('completeResponse')) {completeResponse = JSON.parse(localStorage.getItem('completeResponse'))};

const halfAnHour = 30 * 60 * 1000;

;(async function getLocation() {
  try {
    if (!completeResponse || Date.now() - completeResponse.timestamp >= halfAnHour) {
      const ipapiCall = await fetch('https://ipapi.co/json');
      const ipapiJson = await ipapiCall.json();

      const {latitude, longitude, country} = ipapiJson;

      const fetchWeatherModule = await fetch(`/.netlify/functions/weather_module?lat=${latitude}&lon=${longitude}&geo=${country}`);
      if (!fetchWeatherModule.ok) {throw new Error('Weather serverless API failed!')};
      const fetchWeatherModuleResult = await fetchWeatherModule.json();

      // const mainWeatherDescr = weatherData.weather[0].main;
      // const weatherDescr = weatherData.weather[0].description;

      completeResponse = {
        localStorageWeather: fetchWeatherModuleResult,
        localStorageGeo: country,
        timestamp: Date.now()
      };

      localStorage.setItem('completeResponse', JSON.stringify(completeResponse));
    }
    const {localStorageWeather: {weather: weatherData}, localStorageGeo: geoData} = completeResponse;
    const {weather: [{main: mainWeatherDescr, description: weatherDescr, icon: iconName}]} = weatherData;

    const temps = geoData === "US"
      ? `${weatherData.main.temp} °F`
      : `${weatherData.main.temp} °C`;

    // const iconName = weatherData.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconName}@2x.png`;

    const descrContainer = document.createElement('div');
    main.insertAdjacentElement('afterbegin', descrContainer);

    const mainWeatherDescrContainer = document.createElement('p');
    mainWeatherDescrContainer.textContent = mainWeatherDescr;
    descrContainer.insertAdjacentElement('afterbegin', mainWeatherDescrContainer);

    const weatherDescrContainer = document.createElement('p');
    weatherDescrContainer.textContent = weatherDescr;
    descrContainer.insertAdjacentElement('beforeend', weatherDescrContainer);

    const iconContainer = document.createElement('img');
    iconContainer.setAttribute('src', iconUrl);
    main.insertAdjacentElement('afterbegin', iconContainer);

    const tempsContainer = document.createElement('p');
    tempsContainer.textContent = temps;
    main.insertAdjacentElement('afterbegin', tempsContainer);

    const weatherHeader = document.createElement('p');
    weatherHeader.textContent = 'Atmospheric sensor online...';
    weatherHeader.style.opacity = '0.4';
    weatherHeader.style.display = 'block';
    main.insertAdjacentElement('afterbegin', weatherHeader);
  } catch (err) {
      const requestFailed = document.createElement('p');
      const requestFailed2 = document.createElement('p');

      requestFailed.textContent = 'Telemetry request failed. Scan aborted.';
      requestFailed2.textContent = 'External conditions lost...';

      requestFailed.style.display = 'block';
      requestFailed2.style.display = 'block';

      requestFailed.style.opacity = '0.4';
      requestFailed2.style.opacity = '0.4';

      requestFailed2.style.marginBottom = 'clamp(7px, 1.7vw, 19px)';
      requestFailed2.style.marginRight = 'auto';
      requestFailed2.style.marginLeft = 'auto';

      main.insertAdjacentElement('afterbegin', requestFailed2);
      main.insertAdjacentElement('afterbegin', requestFailed);

      console.error(err.message);
      console.error(err.code);
  }
})()
