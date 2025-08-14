import express from "express";
const app = express();
const port = 3003;

app.set('view engine', 'pug');
app.use(express.static('public'));

const recipe = {
  name: 'sphagetti',
  images: '/images/wow.jpg',
  ingredients: ['salt', 'pepper', 'mango'],
  steps: ['add water', 'add stuffs', 'then eat']
};

app.get('/', (req, res) => {
  res.render('index2', { recipe });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});