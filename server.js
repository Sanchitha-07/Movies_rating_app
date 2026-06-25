const express = require('express');
const path = require('path');
const { MongoClient } = require('mongodb');
const app = express();


// Use environment variables instead of hardcoding credentials
const MONGO_URL = 'mongodb://sanchithas24eee_db_user:sanju777@ac-btzswki-shard-00-00.xffsshn.mongodb.net:27017,ac-btzswki-shard-00-01.xffsshn.mongodb.net:27017,ac-btzswki-shard-00-02.xffsshn.mongodb.net:27017/?ssl=true&replicaSet=atlas-24fmgs-shard-0&authSource=admin&appName=moviedb';
const DB_NAME = 'moviedb';
const COLLECTION_NAME = 'movies';


let db;
const client = new MongoClient(MONGO_URL);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});


app.post('/submited', async (req, res) => {


        const movieData = {
            name: req.body.name,
            link: req.body.link,
            genre: req.body.genre,
            rate: req.body.rate,
            time: req.body.time,


        };
        const result = await db.collection(COLLECTION_NAME).insertOne(movieData); // store data in data base
        res.json({ success: true, id: result.insertedId, message: 'Movie added successfully' });
});


client.connect()
    .then(() => {
        db = client.db(DB_NAME);
        console.log('Connected to MongoDB');
        app.listen(3000, () => console.log('Server running on http://localhost:3000'));
    })
    .catch(err => {
        console.error('Fatal: MongoDB connection failed:', err);
        process.exit(1);
    });
