const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "get req for order",
  });
});
router.post("/", (req, res) => {
  res.status(201).json({
    message: "post req for order",
  });
});
router.get("/:id", (req, res) => {
  res.status(200).json({ message: "get req for order id" });
});
router.patch("/:id", (req, res) => {
  const name=req.body.name;
  const bid=req.body.bid;
  res.status(201).json({
    message: "patch req for order id",
    name:name,
    id:bid
  });
});
router.delete("/:id", (req, res) => {
  res.status(201).json({
    message: "delete req for order id",
  });
});
module.exports = router;
