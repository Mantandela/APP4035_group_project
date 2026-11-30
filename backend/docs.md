const express = require ('express'); //require to import any library
const app = express();
const port = 5000;

app.get('/', (req, res)=>{    // expects to access request to a particular path, on recieve a req e.g get, respond with the function.

    res.send('This is to see if this works')  //respeond by sending a message

}); 

app.listen(port, ()=>{
    console.log("Server is runing")
});

app.get('/student', (req, res) =>{
    res.json(
        {
        name: 'USIU Student1',
        id: 8787,
        course: 'Web App frameworks'
        }
    );
});

app.get('/welcome', (req, res)=>{
    res.send(`
        <h1> Welcome to Our Class </h1>
        <p> We are learning Express responses. </p>
        <button> Get started </button>
    `);
});