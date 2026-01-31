import express from 'express';

const app = express();

const port = 8001;

app.get('/', (req, res) => {
  res.send('This is test 1');
});

app.listen(port, () => {
  console.log('Server is running on port 3000');
});


// This is the new Line 1 

// This is the new Line 2