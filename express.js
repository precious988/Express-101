const express = require('express');
const uuid = require('uuid').v4
const db = require('./studentDb.json')
const fs = require('fs');
const PORT = 2020


const app = express();
app.use(express.json());

//Welcome page response/ server beginning
app.get('/', (req, res) => {
  res.send('Welcome to Festac Hub')
});

//Server content
//Creating student
app.post('/create-student', (req, res) => {
  const { name, isMarried, gender, age, role } = req.body;

  const student = {
    id: uuid(),
    name,
    role,
    gender,
    age,
    isMarried
  };

  db.push(student)
  writeToDb(db)

  res.status(201).json({
    message: "Student successfully created",
    data: student
  })
})
function writeToDb(content) {
  fs.writeFile('./studentDb.json', JSON.stringify(content, null, 2), 'utf-8', (error, data) => {
    if (error) {
      console.log('Error writing file');

    } else {
      data
    }
  })
}


app.get('/get-students', (req, res) => {
  if (db.length > 0) {
    res.status(200).json({
      message: "All students in this Database",
      data: db
    })
  } else {
    res.status(200).json({
      message: "No student available"
    })
  }
});


//Getting a single student
app.get('/get-student/:id', (req, res) => {
  const studentId = req.params.id;
  const student = db.find((student) => student.id === studentId)

  if (!student) {
    res.status(404).json({
      message: "Student Not Found"
    })
  } else {
    res.status(200).json({
      message: "Student found",
      data: student
    });
  }
})

//Updating student
app.patch('/update-student/:id', (req, res) => {
  const studentId = req.params.id;
  const { name, isMarried, gender, age, role } = req.body;

  const studentIndex = db.findIndex((student) => student.id === studentId);

  if (studentIndex === -1) {
    res.status(404).json({
      message: "Student not found"
    });
  }

  
  const student = db[studentIndex];
  db[studentIndex] = {
    ...student,
    name: name ?? student.name,
    isMarried: isMarried ?? student.isMarried,
    gender: gender ?? student.gender,
    age: age ?? student.age,
    role: role ?? student.role
  };

  writeToDb(db);

  res.status(200).json({
    message: "Student updated successfully",
    data: db[studentIndex]
  });
});



//Deleting student
app.delete('/delete-student/:id', (req, res) => {
  const studentId = req.params.id;
  const studentIndex = db.findIndex((student) => student.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({
      message: "No student found"
    });
  }

  const deletedStudent = db.splice(studentIndex, 1)[0];

  writeToDb(db);

  res.status(200).json({
    message: "Student deleted successfully",
    data: deletedStudent
  });
});



//Listening to a PORT
app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
})