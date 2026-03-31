import Contact from "./contact.model.js";
import sendEmail from "../../utils/sendEmail.js";
import { successResponse, errorResponse } from "../../utils/response.js";

// CREATE
export const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    // send email (safe way)
    try {
      await sendEmail({ name, email, phone, message });
    } catch (err) {
      console.error("Email failed but contact saved");
    }

    return successResponse(
      res,
      contact,
      "Contact submitted successfully",
      201
    );
  } catch (error) {
    console.error("Create Contact Error:", error.message);
    return errorResponse(res, "Server Error");
  }
};

// GET ALL
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return successResponse(res, contacts, "Contacts fetched");
  } catch (error) {
    console.error("Get Contacts Error:", error.message);
    return errorResponse(res, "Server Error");
  }
};

// DELETE
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return errorResponse(res, "Contact not found", 404);
    }

    await contact.deleteOne();

    return successResponse(res, null, "Contact deleted");
  } catch (error) {
    console.error("Delete Contact Error:", error.message);
    return errorResponse(res, "Server Error");
  }
};