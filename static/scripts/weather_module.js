const main = document.querySelector('#weather-container');

let completeResponse;
if (localStorage.getItem('completeResponse')) {completeResponse = JSON.parse(localStorage.getItem('completeResponse'))};

const halfAnHour = 30 * 60 * 1000;

;(async function getLocation() {
  try {
    if (!completeResponse || Date.now() - completeResponse.timestamp >= halfAnHour) {
      const ipapiCall = await fetch('https://ipapi.co/json');
      if (!ipapiCall.ok) {throw new Error('IP-based geolocation API failed!')};
      const ipapiJson = await ipapiCall.json();

      const {latitude, longitude, country} = ipapiJson;

      const fetchWeatherModule = await fetch(`/.netlify/functions/weather_module?lat=${latitude}&lon=${longitude}&geo=${country}`);
      if (!fetchWeatherModule.ok) {throw new Error('Weather serverless API failed!')};
      const fetchWeatherModuleResult = await fetchWeatherModule.json();

      completeResponse = {
        fetchWeatherModuleResult,
        country,
        timestamp: Date.now()
      };

      localStorage.setItem('completeResponse', JSON.stringify(completeResponse));
    }
    const {
      fetchWeatherModuleResult: {
        temp,
        main: mainWeather,
        description: weatherDescr,
        icon
      },
      country
    } = completeResponse;

    const temps = country === "US"
      ? `${temp} °F`
      : `${temp} °C`;

    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const descrContainer = document.createElement('div');
    main.insertAdjacentElement('afterbegin', descrContainer);

    const mainWeatherContainer = document.createElement('p');
    mainWeatherContainer.textContent = mainWeather;
    descrContainer.insertAdjacentElement('afterbegin', mainWeatherContainer);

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
