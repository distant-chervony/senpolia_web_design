const main = document.querySelector('#weather-container');

;(async function getLocation() {
  try {
    const ipapiCall = await fetch('https://ipapi.co/json');
    const ipapiJson = await ipapiCall.json()

    const {latitude, longitude, country: geoData} = ipapiJson;

    const fetchWeatherModule = await fetch(`/.netlify/functions/weather_module?lat=${latitude}&lon=${longitude}&geo=${geoData}`);
    if (!fetchWeatherModule.ok) {throw new Error('Weather serverless API failed!')};
    const fetchWeatherModuleResult = await fetchWeatherModule.json();

    console.log(fetchWeatherModuleResult);

    const {weather: weatherData} = fetchWeatherModuleResult;
    console.log(weatherData.weather);

    // const mainWeatherDescr = weatherData.weather[0].main;
    // const weatherDescr = weatherData.weather[0].description;

    const {weather: [{main: mainWeatherDescr, description: weatherDescr, icon: iconName}]} = weatherData;

    let temps;
    (() => {
      switch (geoData) {
        case "US":
          temps = `${weatherData.main.temp} °F`;
          break;

        default:
          temps = `${weatherData.main.temp} °C`;
          break;
      }
    })();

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
    switch (err.code) {
      case 1:
        const permDenied = document.createElement('p');
        const permDenied2 = document.createElement('p');

        permDenied.textContent = 'Telemetry request denied. Scan aborted.';
        permDenied2.textContent = 'External conditions lost...';

        permDenied.style.display = 'block';
        permDenied2.style.display = 'block';

        permDenied.style.opacity = '0.4';
        permDenied2.style.opacity = '0.4';

        permDenied2.style.marginBottom = 'clamp(7px, 1.7vw, 19px)';
        permDenied2.style.marginRight = 'auto';
        permDenied2.style.marginLeft = 'auto';

        main.insertAdjacentElement('afterbegin', permDenied2);
        main.insertAdjacentElement('afterbegin', permDenied);
        break;
      default:
        console.error(err.message);
        console.error(err.code);
        break;
    }
  }
})()
