import express from 'express';
const app=express();
const port=3000;
app.use(express.json());
let users=[{id:1,name:"adi",email:"adi@gmail.com"},
    {id:2,name:"mini",email:"mini@gmail.com"}
];

app.get('/users',(req,res)=>{
    res.send(users);
});

app.post('/users',(req,res)=>{
    const{name,email}=req.body;
    const newuser={
        id:users.length+1,
        name, email
    };
    users.push(newuser);
    res.status(201).send(`user added :${JSON.stringify(newuser)}`);
});

app.put('/users/:id',(req,res)=>{
    const userid=parseInt(req.params.id);
    const{name,email}=req.body;
    const user=users.find(u=>u.id===userid);
    if(!user){
        return res.status(404).send('user not found');
    }
    user.name=name || user.name;
    user.email=email || user.email;
    res.send(`user updated: ${JSON.stringify(user)}`);
});

app.delete('/users/:id',(req,res)=>{
    const userid=parseInt(req.params.id);
    const index=users.findIndex(u=>u.id===userid);
    if(index==-1){
        return res.status(404).send('user not found');
    }
    const deleteduser=users.splice(index,1);
    res.send(`user deleted: ${JSON.stringify(deleteduser)}`);
});

app.listen(port,()=>{
    console.log(`running at http://localhost:${port}`);
});