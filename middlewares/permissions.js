module.exports = function (req, res, next) {
    // Примитивная проверка прав (заглушка)
    const canEdit = req.headers['x-can-edit'];
    if (!canEdit) {
      return res.status(403).send('Forbidden: no access to article');
    }
    next();
  };
  