const routes = require("express").Router();

const myController = require('../controllers/');

routes.get('/', myController.awesomeFuntion);
routes.get('/awesome', myController.reeturnAnotherPerson);

module.exports = routes;
