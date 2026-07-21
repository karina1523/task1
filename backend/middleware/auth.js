const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Получаем токен из заголовка
      token = req.headers.authorization.split(' ')[1];

      // Декодируем токен
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');

      // Добавляем пользователя в req
      req.user = decoded;

      next();
    } catch (error) {
      res.status(401).json({ message: 'Не авторизован, токен недействителен' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Нет токена, доступ запрещен' });
  }
};

module.exports = { protect };