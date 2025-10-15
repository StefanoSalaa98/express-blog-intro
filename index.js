// importo il framework express
const express = require("express");

// creo una istanza di express
const index = express();

// imposto il numero della porta
const port = 3000;

// imposto la rotta di index
index.get("/", (req, res) => {
    // codice funzione
    res.send('<h1> Server del mio blog </h1>')
})

// mettiamo in ascolto il server sulla porta definita
index.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});