const router = require("express").Router();
const referenceController = require("../controllers/reference.controller");

router.post("/", referenceController.createReference);
router.get("/", referenceController.getAllReferences);
router.get("/:id", referenceController.getReferenceById);
router.put("/:id", referenceController.updateReference);
router.delete("/:id", referenceController.deleteReference);

module.exports = router;