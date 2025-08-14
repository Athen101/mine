import React from 'react';
const CountryList=()=>{
    const countries=[{id:1,name:'india',capital:'delhi'},
        {id:2,name:'uk',capital:'london'},
        {id:3,name:'china',capital:'beijing'}
    ]
    return(
        <ul className='country'>
            <h2>list of countries</h2>
            {countries.map(con=>(<li key={con.id}>{con.name},{con.capital}</li>))}
        </ul>
    );
};
export default CountryList;