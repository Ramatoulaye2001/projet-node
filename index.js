const express = require('express');
const app = express();

app.get('/', (req, res) =>{
    res.end('Welcome to my website !');
}
);
app.get('/api/user',(req, res)=>{
    res.jsbackon([
        {id: 1 , name: "Elhadj"},
        {id: 2 , name: "Hadja"}]);
});





app.listen(3000, ()=> {
    console.log("Serveur est lancé sur le port 3000")
});