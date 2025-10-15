// importo il framework express
const express = require("express");

// creo una istanza di express
const index = express();

// imposto il numero della porta
const port = 3000;

// usio il middleware static di express per rendere disponibile i file statici
index.use(express.static('public'));

// imposto la rotta di index
index.get("/", (req, res) => {
    res.send('<h1> Server del mio blog </h1>')
})

// Creiamo un array dove inserire una lista di almeno 5 post, per ognuno indicare titolo, contenuto, immagine e tags (tags è un array di stringhe)
// Creiamo poi una rotta /bacheca che restituisca un oggetto json con la lista dei post.
index.get("/bacheca", (req, res) => {
    // creo l'array di oggetti da ritornare sulla rotta
    const menu = [
        {
            titolo: "ciambellone",
            immagine: "img/post/ciambellone.jpeg",
            contenuto: ["Farina 00",
                "Zucchero Semolato",
                "Uova",
                "Latte intero",
                "Olio di Semi",
                "Lievito per Dolci",
                "Scorza di Limone",
                "Sale"],
            tags: ["ciambella", "ciambellone"]
        },
        {
            titolo: "cracker_barbabietola",
            immagine: "img/post/cracker_barbabietola.jpeg",
            contenuto: ["Farina",
                "Barbabietola cotta (purea o succo)",
                "Olio Extra Vergine d'Oliva",
                "Acqua",
                "Lievito",
                "Sale",
                "Semi (opzionale)"],
            tags: ["cracker", "barbabietola", "snack"]
        },
        {
            titolo: "pane_fritto_dolce",
            immagine: "img/post/pane_fritto_dolce.jpeg",
            contenuto: ["Pane raffermo (o Pan Carré)",
                "Latte",
                "Uova",
                "Zucchero",
                "Burro (o Olio)",
                "Cannella (opzionale)",
                "Estratto di vaniglia (opzionale)"],
            tags: ["pane", "fritto"]
        },
        {
            titolo: "pasta_barbabietola",
            immagine: "img/post/pasta_barbabietola.jpeg",
            contenuto: ["Farina di semola rimacinata (o Farina 00)",
                "Barbabietola cotta (purea)",
                "Uova (o solo acqua per pasta senza uova)",
                "Sale"],
            tags: ["pasta", "barbabietola"]
        },
        {
            titolo: "torta_paesana",
            immagine: "img/post/torta_paesana.jpegs",
            contenuto: ["Pane raffermo (o Pan Carré)",
                "Latte",
                "Uova",
                "Zucchero",
                "Cacao amaro in polvere",
                "Uvetta sultanina",
                "Pinoli",
                "Amaretti secchi (sbriciolati)",
                "Burro fuso (o Olio di semi)",
                "Rum o altro liquore (opzionale)",
                "Scorza di limone"],
            tags: ["torta", "paesana", "dolcedellanonna"]
        }
    ];

    // inviamo la risposta con il json relativo
    res.json(menu)
})

// metto in ascolto il server sulla porta definita
index.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});