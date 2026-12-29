function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", function () {
    console.log(req.method + " " + req.originalUrl + " " + res.statusCode + " " + (Date.now() - start) + "ms");
  });
  next();
}

function setLocals(req, res, next) {
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
  res.locals.flash = {
    success: req.flash("success"),
    error: req.flash("error")
  };
  next();
}

module.exports = { requestLogger, setLocals };
