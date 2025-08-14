import React,{use, useState} from 'react';
const Userstatus=()=>{
    const[online,setOnline]=useState(true);

    const handleToggle=()=>{
        setOnline(status=>(!status));
    }

    return(
        <div>
            <h3>user status</h3>
            <p style={{color:online?'green':'red'}}>
                {online?"online":"offline"}
            </p>
            <button onClick={handleToggle}>{online?"goOffline":"goOnline"}</button>
        </div>
    )
};

export default Userstatus;