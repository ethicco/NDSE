const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const session = require('express-session');
const http = require('http');
const socketIO = require('socket.io');
const formData = require('express-form-data');

const socketMiddleware = require('./middleware/socket');
const bootstrap = require('./libs/bootstrap');
const passport = require('./libs/passport-local');
const onConnection = require('./libs/socket');
const routerApi = require('./routes/v1');


const app = express();

const server = http.Server(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//app.use(formData.parse())
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());

app.use('/api/v1', routerApi);

socketMiddleware(io);

io.on('connection', (socket) => {
  onConnection(io, socket)
});

bootstrap(server, process.env.URL_DB, process.env.PORT || 3000);
