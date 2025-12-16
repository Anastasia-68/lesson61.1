const express = require('express');
const session = require('express-session');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

const usersRoutes = require('./routes/users');
const articlesRoutes = require('./routes/articles');

const app = express();

app.use(express.json());

// Логирование для всех маршрутов
app.use(logger);

// Сессии
app.use(
  session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true,
  })
);

// Маршруты
app.use('/users', usersRoutes);
app.use('/articles', articlesRoutes);

// Обработчик ошибок
app.use(errorHandler);

// Порт 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
