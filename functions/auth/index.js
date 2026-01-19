const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Auth module functions
// - login
// - register (via email and password)

exports.login = onRequest((request, response) => {
  logger.info("Login function called", {structuredData: true});
  // TODO: Implement login logic
  response.send("Login endpoint");
});

exports.register = onRequest((request, response) => {
  logger.info("Register function called", {structuredData: true});
  // TODO: Implement register logic
  response.send("Register endpoint");
});