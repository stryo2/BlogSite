import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = 3000;

let posts=[];


app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));      // adjust if your views folder path differs
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    
    posts = posts.map(p => {
  const plain = p.content.replace(/<[^>]+>/g, ''); // quick strip tags
  return { ...p, excerpt: plain.length > 300 ? plain.slice(0, 300) + '…' : plain };
    });
    res.render('index.ejs',{posts});
});

app.post('/create', (req, res) => {
    const { title, content } = req.body;
    posts.push({ title, content });
    res.redirect('/');
});
app.get('/create', (req, res) => {
    res.render('create.ejs');
});
app.get('/edit/:id', (req, res) => {
    const index = req.params.id;
    const post = posts[index]; 
    
    res.render('edit.ejs', { 
        postId: index, 
        title: post.title, 
        content: post.content 
    });
});
app.post('/edit/:id', (req, res) => {
    const index = req.params.id;
    
    // Overwrite the specific item in the array with new data
    posts[index] = {
        title: req.body.title,
        content: req.body.content
    };

    res.redirect('/'); // Go back home to see the changes
});

app.get('/post/:id', (req, res) => {
    const index = req.params.id;
    const post = posts[index]; 
    
    res.render('post.ejs', { 
        postId: index, 
        title: post.title, 
        content: post.content 
    });
});

function deletePostById(id) {
  const idx = posts.findIndex(p => String(p.id) === String(id));
  posts.splice(idx, 1);
}
app.post('/posts/:id/delete', (req, res) => {
 const index = req.params.id;
   deletePostById(index);
 
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});