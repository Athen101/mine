import express from 'express'
import cookieParser from 'cookie-parser';
import session from 'express-session';
const app=express();
const port=3006;
app.use(express.json());
app.use(cookieParser());
app.use(session({
    secret:'sample',
    resave:false,
    saveUninitialized:false
}));
const students=[];
const availablecourses=['mca','mba','mtech'];
app.post('/login',(req,res)=>{
    const{roll,name,password}=req.body;
    const student=students.find(s=>s.roll===roll);
    if(!student || student.password!==password){
        return res.send("unauthorised login");
    }else{
        req.session.student=student;
    }
    res.send('student logged in');
});

app.post('/register',(req,res)=>{
    const{roll,name,password}=req.body;
    if(students.find(s=>s.roll===roll)){
        return res.send('student alredy registered');
    }
    students.push({roll,name,password,enrolledcourse:[]});
    res.send('student registered');
});

app.get('/course',(req,res)=>{
    if(!req.session.student){
        return res.status(403).send('student not found');
    }
    res.json(availablecourses);
});

app.post('/course',(req,res)=>{
    if(!req.session.student){
        return res.status(403).send('student not found');
    }
    const{coursename}=req.body;
    const student=req.session.student;
    if(!availablecourses.includes(coursename)){ 
       return res.status(404).send('course not available')
    }
    if(student.enrolledcourse.includes(coursename)){
        return res.status(409).send('course alredy registered');
    }
    student.enrolledcourse.push(coursename);
    res.cookie('lastenrolledcourse',coursename,{
        maxAge:2*60*1000,
        httpOnly:true
    });
    res.send(`enrolled in ${coursename}`);
});

app.get('/dashboard',(req,res)=>{
    if(!req.session.student){
        return res.send('student not found');
    }
    res.send(`welcome to dashboard ${req.session.student.name}`);
});

app.get('/logout',(req,res)=>{
    res.clearCookie('lastenrolledcourse');
    req.session.destroy();
    res.send('logged out');
});

app.listen(port,()=>{
    console.log(`running at http://localhost:${port}`);
});