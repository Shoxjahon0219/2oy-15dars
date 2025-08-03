const jwt = require("jsonwebtoken");
require("dotenv").config();

function role(roles) {
  return function chekToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: "Token is not exists" });
    }

    const token = authHeader.split(" ")[1];
    try {
      const unhash = jwt.verify(token, process.env.SECRETKEY);

      if (roles.includes(unhash.role)) {
        req.user = unhash;
        next();
      } else {
        res.status(401).json({ message: "Not permitted" });
      }
    } catch (err) {
      console.log(err);

      res.status(401).json({ message: "Token is unsuitable" });
    }
  };
}

module.exports = role;
