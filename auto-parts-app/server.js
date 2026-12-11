require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to auto parts application." });
});

require("./app/routes/category.routes.js")(app);
require("./app/routes/part.routes.js")(app);
require("./app/routes/priceList.routes.js")(app);
require("./app/routes/priceItem.routes.js")(app);
require("./app/routes/sale.routes.js")(app);
require("./app/routes/saleItem.routes.js")(app);
require("./app/routes/customer.routes.js")(app);
require("./app/routes/employee.routes.js")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});