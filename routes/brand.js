const express = require("express");
const {
  addBrand,
  updateBrand,
  deleteBrand,
  getBrandById,
  getBrand,
} = require("../handlers/brand-handler");
const router = express.Router();

router.post("", async (req, res) => {
  let model = req.body;
  let brands = await addBrand(model);
  res.send(brands);
});

router.get("", async (req, res) => {
  let result = await getBrand();
  res.send(result);
});

router.put("/:id", async (req, res) => {
  let model = req.body;
  let id = req.params["id"];
  await updateBrand(id, model);
  res.send({ message: "updated" });
});

router.delete("/:id", async (req, res) => {
  let id = req.params["id"];
  await deleteBrand(id);
  res.send({ message: "deleted" });
});

router.get("/:id", async (req, res) => {
  let id = req.params["id"];
  let brand = await getBrandById(id);
  res.send(brand);
});

module.exports = router;
