import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedCountriesFlag}) => {
    const [visited, setVisited] = useState(false)
    //console.log(country.population.population)
    
    const handleVisited = () => {
       //setVisited(true)
       //Basic system
    //    if(visited){
    //     setVisited(false)
    //    }
    //    else{
    //     setVisited(true)
    //    }
       //second system
       setVisited(visited ? false : true)
       //third system
      //  setVisited(!visited)
       handleVisitedCountries(country)
    }

    return (
        <div className={`Country ${visited && 'country-visited'} `}>
            <img src={country.flags.flags.png} alt={country.flags.flags.png.alt} />
            <h3>Name : {country.name.common}</h3>
            <p>Population : {country.population.population}</p>
            <p>Area : {country.area.area}{
               country.area.area > 300000 ? ' Big Country ' : ' Small Country '
            }</p>
            <div className='btnDiv'>
               <button className='btn' onClick={handleVisited}>{
            visited ? "visited" : "Not visited"    
            }</button>
            <button className='btn' onClick={() => {handleVisitedCountriesFlag(country.flags.flags.png)}}>Add Visited Flag</button>
            </div>
        </div>
    );
};

export default Country;