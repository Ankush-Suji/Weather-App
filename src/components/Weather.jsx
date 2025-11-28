import React, { useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png.png'
import humidity_icon from '../assets/humidity_percentage.png.png'
import rain_icon from '../assets/rain.png.png'
import snow_icon from '../assets/snow.png.png'
import wind_icon from '../assets/wind.png.png'
import mooon_icon from '../assets/foggy_moon_night.png.png'
import day_icon from '../assets/coudy_day_fog_mist.png.png'





const Weather = () => {
    const inputRef=useRef()
    const [weatherData,setWeatherData]=useState(false);
    const allIcons={
        "01d":clear_icon,
        "01n":clear_icon,
        "02d":wind_icon,
        "02n":wind_icon,
        "03d":rain_icon,
        "03n":rain_icon,
        "04d":snow_icon,
        "04n":snow_icon,
        "05d":mooon_icon,
        "05n":mooon_icon,
        "06d":day_icon,
        "06n":day_icon
    }

    const search =async (city)=>{
        if(city===""){
            alert("Enter City Name !");
            return;
        }
        try {
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            //https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
            const response= await fetch(url);
            const data = await response.json();
            if(!response.ok){
                alert(data.message);
                return;
            }
            console.log(data);
            const icon=allIcons[data.weather[0].icon] || clear_icon
            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon
            })
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
            setWeatherData(false);
            console.error("Error while fetching weather data ");
        }
    }
    // useEffect(()=>{
    //     search("London");
    // })
  return (
    <div className='Weather'>
        <div className="search-bar">
            <input ref={inputRef} type="text" placeholder='search'/>
            <img src={search_icon} alt=""onClick={()=>search(inputRef.current.value)} />
        </div>
        {weatherData?<>
           <img src={weatherData.icon} alt="" className='Weather_icon'/>
        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='location'>{weatherData.location}</p>
        <div className="Weather-data">
            <div className="col">
                <img src={humidity_icon} alt="" />
                <div>
                    <p>{weatherData.humidity} %</p>
                    <span>Humidity</span>
                </div>
            </div>
                        <div className="col">
                <img src={wind_icon} alt="" />
                <div>
                    <p>{weatherData.windSpeed} Km/H</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
        </>:<></>}
     
    </div>
  )
}

export default Weather
