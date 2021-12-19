import express from "express";
const app = express();
const port = 2000;

app.get('/', (req, res) => {
  res.send('Welcome');
})


app.listen(port, () => {
  console.log(`Server running on port ${port}.`);
});
