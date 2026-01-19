const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Dashboard module functions
// - show all POS apps owned by user
// - using 2 Firebase projects: project_auth and project_data
// - communication: project_auth has collection /users/{user_id}/projects/{project_id} with id and location
// - after login, show all projects
// - user selects project, redirected to project_data

exports.getProjects = onRequest((request, response) => {
  logger.info("Get projects function called", {structuredData: true});
  // TODO: Implement get projects logic
  response.send("Get projects endpoint");
});