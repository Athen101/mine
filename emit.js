const EventEmitter=require('events');
const emitter=new EventEmitter();
emitter.on('greet',()=>{
    console.log('welcome and glad to meet u');
});

emitter.on('login',(username)=>{
    console.log(`${username} logged in `);
});

emitter.emit('greet');
emitter.emit('login','athena');