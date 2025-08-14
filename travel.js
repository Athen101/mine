import express from 'express';
import multer from 'multer';
const app = express();
const port = 3004;

const upload = multer(); // No file upload, just parsing form data

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <form action="/submit" method="POST">
      <input type="text" name="name" placeholder="Your Name" required><br>
      <input type="email" name="email" placeholder="Your Email" required><br>
      <textarea name="description" placeholder="Describe your issue" required></textarea><br>
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post('/submit', upload.none(), (req, res) => {
  res.render('index1', { data: req.body });
});

app.listen(port, () => {
  console.log(`Feedback app running at http://localhost:${port}`);
});