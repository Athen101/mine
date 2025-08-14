const fs = require('fs');


function add(a, b, callback) {
  const sum = a + b;
  console.log("Sum is:", sum);
  callback(sum);
}


function multiplyAndReadFile(result) {
  const final = result * 10;
  console.log("Final result after multiplying by 10:", final);

  
  fs.readFile('file.txt', 'utf-8', (err, data) => {
    if (err) {
      console.error("Error reading file:", err.message);
      return;
    }
    console.log("Contents of file.txt:\n", data);
  });
}

add(5, 10, multiplyAndReadFile);