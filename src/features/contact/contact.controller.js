import Contact from "./contact.model.js";
import sendEmail from "../../utils/sendEmail.js";
import { successResponse } from "../../utils/response.js";
import asyncHandler from "express-async-handler";
import { updateStatusSchema } from "../../validations/contact.validation.js";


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

  //  email (Email fail but contact save )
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

// GET ALL (with filter)
export const getAllContacts = asyncHandler(async (req, res) => {
  const { status } = req.query;

  let filter = {};

  //  filter apply
  if (status) {
    filter.status = status;
  }

  const contacts = await Contact.find(filter).sort({ createdAt: -1 });

  return successResponse(res, contacts, "Contacts fetched");
});


// UPDATE STATUS
export const updateContactStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // VALIDATION
  const { error } = updateStatusSchema.validate(req.body);

  if (error) {
    const err = new Error(error.details[0].message);
    err.status = 400;
    throw err;
  }

  const { status } = req.body;

  const contact = await Contact.findById(id);

  if (!contact) {
    const err = new Error("Contact not found");
    err.status = 404;
    throw err;
  }

  // SAFE UPDATE
  contact.status = status;

  await contact.save();

  return successResponse(res, contact, "Status updated");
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