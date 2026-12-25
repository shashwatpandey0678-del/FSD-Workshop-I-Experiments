const express = require('express');

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'Aman', branch: 'ECE' },
    { id: 2, name: 'Rahul', branch: 'CSE' }
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: req.body.name,
        branch: req.body.branch
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id === Number(req.params.id));

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    student.name = req.body.name ?? student.name;
    student.branch = req.body.branch ?? student.branch;

    res.json(student);
});

app.delete('/students/:id', (req, res) => {
    const index = students.findIndex(s => s.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const deletedStudent = students.splice(index, 1);

    res.json(deletedStudent[0]);
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});