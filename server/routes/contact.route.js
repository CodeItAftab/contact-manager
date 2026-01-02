const {
  deleteContact,
  createContact,
  getAllContacts,
} = require("../controllers/contact.controller");

const router = require("express").Router();

router.get("/contacts", getAllContacts);

router.post("/create", createContact);

router.delete("/delete/:id", deleteContact);

module.exports = router;
