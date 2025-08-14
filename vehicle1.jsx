import React from 'react';
const container={
    display:"flex",
    gap:"20px",
    justifyContent:"center",
    MarginTop:"100px"
};
const card={
    padding: "30px",
    borderRadius:"10px",
    backgroundColor:"blue",
    width:"250px",
    textAlign:"center",
};

const Car =()=>{
    return(
        <div style={container}>
        <div style={card}>
        <strong>vehicle information</strong>
        <p>sedan</p>
        
        </div>
        <div style={card}>
        <strong>vehicle information</strong>
        <p>honda</p>
        </div>

        <div style={card}>
        <strong>vehicle information</strong>
        <p>lamborgini</p>
        </div>

    </div>
    );
};
export default Car;