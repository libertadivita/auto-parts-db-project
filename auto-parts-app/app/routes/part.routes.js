module.exports = app => {
  const parts = require("../controllers/part.controller.js");
  var router = require("express").Router();

  router.post("/", parts.create);
  router.get("/", parts.findAll);

  router.get("/top", parts.getTopParts);
  
  router.get("/:id", parts.findOne);
  router.put("/:id", parts.update);
  router.delete("/:id", parts.delete);
  router.delete("/", parts.deleteAll);

  router.get("/:id/categoryname", parts.getCategoryName);
  router.get("/:id/category", parts.getCategory);
  router.get("/:id/categorysafe", parts.getCategorySafe);
  

  app.use('/api/parts', router);
};
