const fs=require('fs');
const readstream=fs.createReadStream('data.txt','utf-8');
readstream.on('data',(chunk)=>{
    console.log("chunk ",chunk);
});
readstream.on('end',()=>{
    console.log('finished reading');
});