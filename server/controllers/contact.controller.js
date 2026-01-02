const Contact = require("../models/contact.model");

const getAllContacts = async (req, res) => {
  try {
    // Return newest contacts first
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const newContact = new Contact({ name, email, phone, message });
    await newContact.save();
    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ message: "Failed to create contact" });
  }
};

const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedContact = await Contact.findByIdAndDelete(id);
    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.status(200).json({
      message: "Contact deleted successfully",
      id: deletedContact._id,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete contact" });
  }
};

module.exports = {
  getAllContacts,
  createContact,
  deleteContact,
};
