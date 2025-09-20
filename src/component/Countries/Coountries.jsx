import { use, useState } from "react";
import Country from "../Country/Country";
import './Contries.css';

const Coountries = ({countriPromse}) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlag, setvisitedFlag] = useState([])

  const handleVisitedCountries = (country) => {
    console.log('country cliick', country)
    const newVisitedCountries = [...visitedCountries, country]
    setVisitedCountries(newVisitedCountries)
  }

  const hendlevisitedFlag = (flag) =>{
    const newVisitedFlags = [...visitedFlag, flag]
    setvisitedFlag(newVisitedFlags)

  }



    const countriesData = use(countriPromse)
    const allCountries = countriesData.countries
    return (
        <div >
            <h1>All countries Details: {allCountries.length} </h1>
            <h3>Total Country Visited: {visitedCountries.length} </h3>
            <h3>Total Flags Visited: {visitedFlag.length} </h3>
            <ol>
              {
                visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common} </li>)
              }
            </ol>
            <div className="visited">
              {
                visitedFlag.map((flag, index) => <img key={index} src={flag}></img>)
              }
            </div>



          <div className="countries">
              {
                allCountries.map(country=> <Country key={country.cca3.cca3} country={country} handleVisitedCountries={handleVisitedCountries} hendlevisitedFlag={hendlevisitedFlag} ></Country>)
            }
          </div>
        </div>
    );
};

export default Coountries;