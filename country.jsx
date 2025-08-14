import React from 'react';
const CountryList=()=>{
    const countries=[
        {id:1, country:"India", capital:"delhi"},
        {id:2, country:"China", capital:"beijing"},
        {id:3, country:"uk", capital:"london"}
    ];
    return(
        <ul className='country' >
            <h2 className='heading'>list of coutries</h2>
            {countries.map(con=>(<li key={con.id}>{con.country},{con.capital}</li>))}
        </ul>
    )
};

export default CountryList;