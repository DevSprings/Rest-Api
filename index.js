const express = require('express');
const path = require('path');
const users = require('./routers/users');
// const login = require('./routers/login');
const signup = require('./routers/signup');

const app = express();
const PORT = 4000;

app.use(express.json());

app.use(express.urlencoded({extended: true}));

const frontendPath = path.join(__dirname, 'frontend');


// app.post('/formPost', (req, res) => {
//     console.log(req.body)
// })

app.use('/users', users);
// app.use('/login', login);
app.use('/signup', signup);

app.get('/', (req, res) => {
    console.log("Hello World");
    res.send('Welcome to the REST API');
});
// app.get('/me', (req, res) => {
//     res.send("Hay here I am!")
// })
app.use((req, res) => {
    res.status(404);
    res.sendFile(`${frontendPath}/error.html`);
})
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

