const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '030504',
    database: 'gym'
})

db.connect((err) => {
    if (err) throw err;
    console.log("Database connected");
})

app.get('/gym', (req, res) => {
    db.query("select * from gym_tracker", (err, result) => {
        if (err) return res.status(500).json({ 'message': "Error" })
        res.json(result)
    })
})


app.post('/gym', (req, res) => {
    db.query("insert into gym_tracker(exercise,sets,reps,weight) values(?,?,?,?)", [req.body.exercise, req.body.sets, req.body.reps, req.body.weight], (err, result) => {
        if (err) return res.status(500).json({ 'message': err.message })
        res.json({ "Message": "Added the info" })
    })
})

app.delete('/gym/:id', (req, res) => {
    db.query("delete from gym_tracker where id = ?", [Number(req.params.id)], (err, result) => {
        if (err) return res.status(500).json({ 'message': err.message })
        return res.status(204).send()
    })
})


app.listen(3000, () => {
    console.log("http://localhost:3000/gym")
})