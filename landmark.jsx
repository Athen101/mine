import React from "react";

const landmarks = [
  { name: "Vidhana Soudha", loc: "Bengaluru", count: "India" },
  { name: "Big Ben", loc: "London", count: "United Kingdom" },
  { name: "Statue of Liberty", loc: "New York", count: "USA" }
];

const LandmarksGrid = () => {
  return (
    <div>
      {landmarks.map((landmark, index) => (
        <div className="land2" key={index}>
          <p>{landmark.name}</p>
          <p>{landmark.loc}</p>
          <p>{landmark.count}</p>
        </div>
      ))}
    </div>
  );
};

export default LandmarksGrid;