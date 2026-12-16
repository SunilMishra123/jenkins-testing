const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send("Hello! Welcome to my first web server.");
})

app.get("/firstAPI", (req, res) => {
  res.send("Hii my name is API CALL!!");
})

app.listen(3000, () => {
  console.log("Server is running on port 3000...........");
});

// web server
//a web server is a software that receives requests from the clients and sends back response.

