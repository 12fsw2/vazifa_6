const CustomErrorHandler = require("../error/custom-error.handler")
const bookValidator = require("../validator/book.validator")

module.exports = function(req, res, next) {
    const { error } = bookValidator(req.body)

    if(error) {
      throw CustomErrorHandler.BadRequest(error.message)  
    }

    next()
}