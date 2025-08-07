import React from 'react'
import { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
//import wicon from "../src/assets/clipart248259.png"
import axios from "axios"
const App = () => {


const [search, setSearch]=useState("")
const [loading, setLoading]=useState(false)
const [temperature, setTemperature] =useState(null)
const [humidity, setHumidity] = useState(null)
const [windSpeed, setWindSpeed] =useState(null)
const [cityName, setCityName] = useState("")
const [weatherIcon, setWeatherIcon] = useState("01d")

const API_KEY="21c2a17a555fb405bb46ff45cb499662"

const fetchweather=async()=>{
  if(!search) return;
  setLoading(true)
  try{
     const {data}= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`)
     console.log(data);
     if(data.cod===200){
      setTemperature(data.main.temp);
      setHumidity(data.main.humidity);
      setWindSpeed(data.wind.speed);
      setCityName(data.name);
      setWeatherIcon(data.weather[0].icon);
     }
  }catch(error){
    console.log(error);
    setTemperature(null);
      setHumidity(null);
      setWindSpeed(null);
      setCityName("city not found");
      setWeatherIcon("01d");
  }
  setLoading(false); 
}

  return (
    <div className='flex flex-col justify-center items-center h-screen bg-gradient-to-br from-sky-300 to-black text-white'>
    <div className='flex items-center bg-white rounded-full px-4 py-2 mb-6 w-80 shadow-lg '>
        {/* Search bar and icon*/}

      <input type="text" placeholder='search'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      className='flex-1 text-black outline-none px-2 '/>
      <FaSearch onClick={fetchweather}

     className='text-gray-500 cursor-pointer'/>     
    </div>
    
    {/* whether icon */}
    <img src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`
} alt="" className='w-17 h-17 mb-3'/>
    
    {/* Temperature and city */}
        <h1 className='text-4xl font-bold'>{loading?"loading..":temperature!==null?`${temperature}°C`:"--"}</h1>
        <h2 className='text-2xl mt-2 font-semibold'>{cityName ||"type to check temperature"}</h2>
 

    {/*Humidity and wind speed*/} 

    <div className='flex w-full max-w-md mt-6  flex-col md:flex-row justify-between items-center md:items-start'>
      <div className='flex flex-col items-center mb-3 md:mb-0'>
        <WiHumidity className='text-2xl'/>
        <span className='text-lg font-medium'>{humidity!==null?`${humidity}%`:"--"}</span>
        <p className='text-sm'>Humidity</p>
      </div>
       
       <div className='flex flex-col items-center'>
        <WiStrongWind className='text-2xl'></WiStrongWind>
        <span className='text-lg font-medium'>{windSpeed!==null?`${windSpeed}km/h`:"--"}</span>
        <p className='text-sm '>Wind Speed</p>
       </div>
       </div>


    </div>
    
  )
}

export default App
