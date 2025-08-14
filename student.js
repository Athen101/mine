import express from 'express'
import cookieParser from 'cookie-parser';
import session from 'express-session';
const app=express();
const port=3005;
app.use(express.json());
app.use(cookieParser());
app.use(session({
    secret:'sample',
    resave:false,
    saveUninitialized:false
}));
const students=[];
app.post('/login',(req,res)=>{
    const{roll,name,password}=req.body;
    const student=students.find(s=>s.roll===roll);
    if(!student || student.password!==password){
        return res.send("unauthorised login");
    }else{
        req.session.student=student;
        res.cookie('studentportalaccess',roll,{
            maxAge:180000,
            httpOnly:true
        });
    }
    res.send('student logged in');
});

app.post('/register',(req,res)=>{
    const{roll,name,password}=req.body;
    if(students.find(s=>s.roll===roll)){
        return res.send('student alredy registered');
    }
    students.push({roll,name,password});
    res.send('student registered');
});

app.get('/dashboard',(req,res)=>{
    if(!req.session.student){
        return res.send('student not found');
    }
    res.send(`welcome to dashboard ${req.session.student.name}`);
});

app.get('/logout',(req,res)=>{
    res.clearCookie('studentportalaccess');
    req.session.destroy();
    res.send('logged out');
});

app.listen(port,()=>{
    console.log(`running at http://localhost:${port}`);
});