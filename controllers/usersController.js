exports.getUsers = (req, res) => {
    res.send('List of users');
  };
  
  exports.getUserById = (req, res) => {
    res.send(`User with id ${req.params.userId}`);
  };
  
  exports.createUser = (req, res) => {
    res.send('User created');
  };
  