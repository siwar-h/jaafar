const swaggerJsdoc = require("swagger-jsdoc");

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API Documentation",
      version: "1.0.0",
      description: "API documentation for my Node.js server",
    },
    servers: [
      {
        url: "http://localhost:3000", // Update this with your server's URL
      },
    ],
  },
  apis: ["./routes/*.js"], // Path to your API documentation comments
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
