import { useState } from 'react';
import './Country.css';
const Country = ({country, handleVisitedCountries, hendlevisitedFlag}) => {
    const [visited, setVisited] = useState(false);
   

    // console.log(country.area.area)

    const hendleVisited = ()=>{
        // if(visited){
        //     setVisited(false)
        // }
        // else{
        //     setVisited(true)
        // }
        setVisited(!visited)
        handleVisitedCountries(country)
    }

    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.
flags?.png} alt={country.flags.
flags.alt} />
            <h2 className='color'>Name:  {country.name.common} </h2>
            <p className='color2'>population: {country.population.population} </p>
            <p className='color2'>Area: {country.area.area}--{country.area.area>300000 ?"Big Country":"Small Country"} </p>
            <button onClick={hendleVisited} >
                {visited ? 'Visited' : 'Not Visited'}
            </button>
        <button onClick={()=>{hendlevisitedFlag(country?.flags?.
flags?.png)}} >Add visited Flag</button>
        </div>
    );
};

export default Country;