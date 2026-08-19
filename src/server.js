const express = require ("express");

const app = express()

app.use = (express.json())

app.get("/health", function(req, res){
    res.status(200).json({status: "ok"});
});

const porta = 3000

app.listen(porta, function() {
    console.log(`servidor funcionando na porta ${porta}`);
})

