import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Tenets Softech API",
      version: "1.0.0",
      description: "Backend API documentation",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
 apis: ["./src/docs/**/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;