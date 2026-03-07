export default async function getLocation(event) {
  // const lokIq = process.env.LOKATIONIQ_KEY;
  const weatherKey = process.env.WEATHER_KEY;

  const requestURL = new URL(event.url);

  const lat = requestURL.searchParams.get('lat');
  const lon = requestURL.searchParams.get('lon');
  const geoData = requestURL.searchParams.get('geo');

  if (!lat || !lon) {
    return new Response(
      JSON.stringify({error: 'Missing latitude, longitude or geolocation data!'}),
      {
      statusCode: 400
      }
    )
  }

  try {
    // const url = new URL('https://us1.locationiq.com/v1/reverse');
    //   url.searchParams.set('key', lokIq);
    //   url.searchParams.set('lat', lat);
    //   url.searchParams.set('lon', lon);
    //   url.searchParams.set('format', 'json');
    // console.log(url);
    // const revGeo = await fetch(url);
    // if (!revGeo.ok) {throw new Error('Reverse geocoding failed!')};
    // const revGeoJson = await revGeo.json();

    const weatherUrl = new URL('https://api.openweathermap.org/data/2.5/weather')
      weatherUrl.searchParams.set('lat', lat);
      weatherUrl.searchParams.set('lon', lon);
      weatherUrl.searchParams.set('appid', weatherKey);
    switch (geoData) {
      case "US":
        weatherUrl.searchParams.set('units', 'imperial');
        break;
      case "UA":
        weatherUrl.searchParams.set('units', 'metric');
        weatherUrl.searchParams.set('lang', 'ua');
        break;
      default:
        weatherUrl.searchParams.set('units', 'metric');
        break;
    }

    const getWeatherData = await fetch(weatherUrl);
    if (!getWeatherData.ok) {throw new Error('Weather API failed!')};
    const getWeatherDataJson = await getWeatherData.json()
    
    const resultData = {
      // geocode: revGeoJson,
      weather: getWeatherDataJson
    }
    return new Response(
      JSON.stringify(resultData),
      {
        statusCode: 200,
        headers: {'Content-Type': 'application/json'}
      }
    );

  } catch (err) {
    console.error(err.message)
    return new Response(
      JSON.stringify({error: 'Server error'}),
      {statusCode: 500}
    );
  }
}
