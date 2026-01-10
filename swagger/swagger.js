const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MyTodo API',
      version: '1.0.0'
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = app => {
  app.use('/doc', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
