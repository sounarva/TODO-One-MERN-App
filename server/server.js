const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()
const dbConnection = require('./config/db')
const authRoutes = require('./routes/auth.route')
const taskRoutes = require('./routes/tasks.route')

const app = express()
const port = process.env.PORT

dbConnection();

app.use(cors())
app.use(express.json())


app.use("/api/auth" , authRoutes)
app.use("/api/tasks" , taskRoutes)

// simple health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ msg: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ msg: 'Server error' });
});

app.listen(port , ()=>{
    console.log(`Server Is Running On PORT : ${port}`)
})