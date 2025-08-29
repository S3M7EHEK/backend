// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect ('mongodb://localhost:27017/todoApp',{
useNewUrlParser: true,
useUnifiedTopology: true,
});

// Define schema
const todoSchema = new mongoose.Schema({task: String});
const Todo = mongoose.model('Todo', todoSchema);


//ROUTES 
 app.get('/todos', async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post('/todo', async(req, res) => {
const newTodo = new Todo ({task : req.body.task});
await newTodo.save();
res.json(newTodo);
});

app.delete('/todo/:id', async(req, res) => {
await Todo.findByIdAndDelete (req.params.id);
res.json ({message : 'Deleted'});
});

app.listen(5000, () => console.log ('Server running on port 5000') );