const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const http = require('http');
const socketIO = require('socket.io');

const socketMiddlewares = require('./middleware/socket');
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

app.use(bodyParser.json({ limit: '1mb' }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: true, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

app.use('/api/v1', routerApi);

socketMiddlewares(io);

io.on('connection', (socket) => {
  onConnection(io, socket)
});

bootstrap(server, process.env.URL_DB, process.env.PORT || 3000);
