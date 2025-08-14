import React from "react";
import PropTypes from "prop-types";
const CourseCard=({coursetitle,duration,name})=>{
    return(
        <div>course title {coursetitle}
        <p>duration {duration}</p>
        <p>name {name}</p>
        </div>
    );
    
};
CourseCard.propTypes={
    coursetitle:PropTypes.string.isRequired,
    duration:PropTypes.number,
    name:PropTypes.string.isRequired
};

export default CourseCard;