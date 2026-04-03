import Contact from "./contact.model.js";
import sendEmail from "../../utils/sendEmail.js";
import { successResponse } from "../../utils/response.js";
import asyncHandler from "express-async-handler";


// CREATE
export const createContact = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, phone, message } = req.body;

  const contact = await Contact.create({
    firstName,
    lastName,
    email,
    phone,
    message,
  });

  if (!contact) {
    const err = new Error("Contact not created");
    err.status = 400;
    throw err;
  }

  //  email (fail ho to bhi continue)
  try {
    await sendEmail({
      name: `${firstName} ${lastName}`, 
      email,
      phone,
      message,
    });
  } catch (err) {
    console.error("Email failed but contact saved");
  }

  return successResponse(
    res,
    contact,
    "Contact submitted successfully",
    201
  );
});

// GET ALL
export const getAllContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });

  if (!contacts) {
    const err = new Error("No contacts found");
    err.status = 404;
    throw err;
  }

  return successResponse(res, contacts, "Contacts fetched");
});

// DELETE
export const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    const err = new Error("Contact not found");
    err.status = 404;
    throw err;
  }

  await contact.deleteOne();

  return successResponse(res, null, "Contact deleted");
});