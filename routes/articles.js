const express = require('express');
const router = express.Router();

const permissions = require('../middlewares/permissions');
const articlesController = require('../controllers/articlesController');

router.get('/', permissions, articlesController.getArticles);

router.get('/:articleId', permissions, articlesController.getArticleById);

module.exports = router;
