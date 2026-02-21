const router = require("express").Router();
const ctrl = require("../controllers/service.controller");

router.post("/", ctrl.createService);
router.get("/", ctrl.getAllServices);
router.get("/:id", ctrl.getServiceById);
router.put("/:id", ctrl.updateService);
router.delete("/:id", ctrl.deleteService);

module.exports = router;