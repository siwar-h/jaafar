const express = require ('express');
const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./swaggerConfig"); 
const mongoose = require('mongoose');



require('dotenv').config()
const app = express();
app.use(express.json())


const PORT = process.env.PORT || 5000 ;




mongoose.connect(process.env.DB_URI)
.then(()=> console.log("DataBase connected successfully"))
.catch((err)=>console.log('error',err))



app.listen(PORT,(err)=>{
    err ? console.log('err', err) : console.log(`server is running on port : ${PORT}`)
})
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`)})