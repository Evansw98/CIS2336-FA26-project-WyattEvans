const express = require('express');
const app = express();

const fs = require('fs');
const path = require('path');

const pathFront = express.static(path.join(__dirname, '../frontend'));
app.use(pathFront);

app.use(express.urlencoded({extended: true}));

app.post('/booking',(req,res)=>{
    const room = req.body.room;
    const date = req.body.date;
    const start = req.body.start;
    const end = req.body.end;
    const name = req.body.name;
    const studentId = req.body.studentId;
    const email = req.body.email;

    const filePath = path.join(__dirname, 'formData.json');

    const newEntry = {
        room: room,
        date: date,
        start: start,
        end: end,
        name: name,
        studentId: studentId,
        email: email
    }

    console.log(newEntry);

let existingData = [];

if(fs.existsSync(filePath)){
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    if(fileContent){
        existingData = JSON.parse(fileContent);
    }
}

let conflict = false;

for (let i = 0; i < existingData.length; i++){
    if (existingData[i].date == newEntry.date && existingData[i].room == newEntry.room){
        if (existingData[i].end > newEntry.start && existingData[i].start < newEntry.end){
            conflict = true;
            break;
        }
    }
}

if (conflict) {
    res.send("Sorry, your booking conflicts with another reservation. Please select a different room or time.")
}
else{
    existingData.push(newEntry);
    fs.writeFileSync(filePath, JSON.stringify(existingData));
    res.send("Your booking has been reserved!");
}

});

const port = 8080;

app.listen(port, ()=>{
    console.log(`Server running at http://localhost:${port}`);
});
