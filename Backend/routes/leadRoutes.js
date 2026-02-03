const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const controller = require("../controllers/leadController");

router.use(auth);
router.get("/", controller.getLeads);
router.post("/", controller.createLead);
router.put("/:id", controller.updateLead);
router.delete("/:id", controller.deleteLead);

module.exports = router;

