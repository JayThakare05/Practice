import Box from '@mui/material/Box';
import { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export default function SearchBox({updateInfo}){
  let [city,setCity]=useState('');
  const weather_upi ='https://api.openweathermap.org/data/2.5/weather?q='
  let api_key = '9f88566ead3eec18ca5926337741b323'
  const handleInputs=(e)=>{
    setCity(e.target.value);
  }

const Weather= async (city)=>{
   let res = await fetch(`${weather_upi}${city}&appid=${api_key}&units=metric`);
   let response = await res.json();

   let result = {
        city:city,
        temp: response.main.temp,
        tempMin: response.main.temp_min,
        tempMax: response.main.temp_max,
        humidity: response.main.humidity,
        feelsLike: response.main.feels_like,
        weather: response.weather[0].description,
};
  console.log(result)
    updateInfo(result)

}

  const handleSubmit =(e)=>{
    e.preventDefault();
    Weather(city);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
      <h1>Weather</h1>
      <TextField id="outlined-basic" label="City" variant="outlined" name='city' value={city} onChange={handleInputs}  />
      <br /><br />

      <Button variant="contained" type='submit'>Search</Button>
      </form>
    </>
  )
}