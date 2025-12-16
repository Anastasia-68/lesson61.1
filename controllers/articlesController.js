exports.getArticles = (req, res) => {
    res.send('List of articles');
  };
  
  exports.getArticleById = (req, res) => {
    res.send(`Article with id ${req.params.articleId}`);
  };
  