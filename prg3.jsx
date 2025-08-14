import React from "react";
const container={
    display:"flex",
    gap:"20px",
    justifyContent:"center",
    marginTop:"20px"
};

const card={
    padding:"20px",
    borderRadius:"20px",
    backgroundColor:"blue",
    textAlign:"center"
}

const Car=()=>{
    return(
        <div style={container}>
            <div style={card}>
                <p><strong>vehicle information</strong></p>
                <p>sedan</p>
            </div>
            <div style={card}>
                <p><strong>vehicle information</strong></p>
                <p>honda</p>
            </div>
            <div style={card}>
                <p><strong>vehicle information</strong></p>
                <p>bmw</p>
            </div>
        </div>
    );
};

export default Car;