import express from "express";
import { createContact, deleteContact, getAllContacts, updateContactStatus } from "./contact.controller.js";
import validateContact from "../../middleware/validateContact.js";
import protect from "../../middleware/authMiddleware.js";
import authorizeRoles from "../../middleware/roleMiddleware.js";
import { ROLES } from "../../constants/roles.js";

const router = express.Router();

// POST (/api/contact)
router.post("/", validateContact, createContact);

// GET fetch all contacts
router.get("/", getAllContacts);

//PATCH (/api/contact/:id/status)
router.patch("/:id/status", updateContactStatus);

// DELETE /api/contact/:id
router.delete("/:id",protect,authorizeRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),deleteContact);
export default router;