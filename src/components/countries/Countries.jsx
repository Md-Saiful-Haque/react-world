import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedCountriesFlag, setVisitedCountriesFlag] = useState([])
    
    const handleVisitedCountries = (country) => {
        //console.log('visited country clicked')
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries)
    }

    const handleVisitedCountriesFlag =(Flag) =>{
        const newVisitedCountriesFlag = [...visitedCountriesFlag, Flag]
        setVisitedCountriesFlag(newVisitedCountriesFlag)

    }


    const countriesData = use(countriesPromise)
    const countries = countriesData.countries
    console.log(countries)
    return (
        <div>
            <h3>In the countries : {countries.length}</h3>
            <h4>Total Country Visited : {visitedCountries.length} </h4>
            <ol>
                {
                    visitedCountries.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flags-container'>
                {
                    visitedCountriesFlag.map((Flag, index) => <img key={index} src={Flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country country={country} handleVisitedCountries = {handleVisitedCountries} handleVisitedCountriesFlag={handleVisitedCountriesFlag}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;