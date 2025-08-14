import express from 'express';
const app=express();
const port=3001;
app.use(express.json());
let products=[{id:1,name:"samsung",price:20000,stock:50},
    {id:2,name:"xiami",price:30000,stock:60}
];

app.get('/products',(req,res)=>{
    res.send(products);
});

app.post('/products',(req,res)=>{
    const{name,price,stock}=req.body;
    if(!name || !price || !stock){
        return res.status(400).send('product not found');
    }
    const newprod={
        id:products.length+1,
        name, price , stock
    };
    products.push(newprod);
    res.status(201).send(`products added :${JSON.stringify(newprod)}`);
});

app.put('/products/:id',(req,res)=>{
    const prodid=parseInt(req.params.id);
    const{name,price,stock}=req.body;
    const prod=products.find(p=>p.id===prodid);
    if(!prod){
        return res.status(404).send('product not found');
    }
    prod.name=name || prod.name;
    prod.price=price || prod.price;
    prod.stock=stock || prod.stock;
    res.send(`product updated: ${JSON.stringify(prod)}`);
});

app.delete('/products/:id',(req,res)=>{
    const prodid=parseInt(req.params.id);
    const index=products.findIndex(p=>p.id===prodid);
    if(index==-1){
        return res.status(404).send('product not found');
    }
    const deletedprod=products.splice(index,1);
    res.send(`product deleted: ${JSON.stringify(deletedprod[0])}`);
});

app.listen(port,()=>{
    console.log(`running at http://localhost:${port}`);
});