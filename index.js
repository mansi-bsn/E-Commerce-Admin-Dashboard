
const express = require('express');
const ejs = require('ejs');
const db = require('./db/db.connection');
const routes = require('./routes/routes');
const prodRoute = require('./routes/productRoute')
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const path = require('path');
const app = express();

const PORT = 3000;
app.set('view engine', 'ejs');
app.use(express.static('public'));
// app.use()
app.use(bodyParser.urlencoded({extended: true}));
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));
db();
app.use('/', routes)
app.use('/', prodRoute);

app.listen(PORT, (err) => {
    if (!err) {
        console.log(`Server is running on localhost:${PORT}`);
    }else {
        console.log("Err: ", err);
    }
})

