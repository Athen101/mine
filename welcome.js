const fs = require('fs');

fs.writeFile('welcome.txt', "welcome to node", (err) => {
  if (err) {
    console.log('error writing file');
    return;
  }

  fs.readFile('welcome.txt', 'utf-8', (err, data) => {
    if (err) {
      console.log('error reading file');
      return;
    }

    function read(content, callback) {
      callback(content);
    }

    function pr(output) {
      console.log("content:", output);
    }

    read(data, pr);
  });
});