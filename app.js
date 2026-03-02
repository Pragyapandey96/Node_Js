const express = require('express');
// express app
const app = express();

// register view engine
app.set('view engine', 'ejs');

// listen for request
app.listen(3000);

app.get('/', (req, res) => {
    //res.send('<p>home page</p>');
    const blogs = [
{title: 'yoshi finds eggs', snippet: 'lorem ipsum dolor sit amet consecteture'},
{title: 'mario finds stars', snippet: 'lorem ipsum dolor sit amet consecteture'},
{title: 'How to defeat bowser', snippet: 'lorem ipsum dolor sit amet consecteture'},
    ];
    
    res.render('index',{title: 'Home', blogs: blogs});
});


app.get('/about', (req, res) => {
    //res.send('<p>about page</p>');
     res.render('about' , {title: 'About Us'});
});

app.get('/blogs/create', (req, res) => {
    res.render('create', {title: 'Create a new blog'});
})

// 404 page
app.use((req, res) => {
    res.status(404).render('404', {title: '404'});
});

