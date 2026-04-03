import express from "express";
import {createService,deleteService,getAllServices, updateService,} from "./services.controller.js";
import protect from "../../middleware/authMiddleware.js";
import { ROLES } from "../../constants/roles.js";
import authorizeRoles from "../../middleware/roleMiddleware.js";
import upload from "../../middleware/uploadMiddleware.js";

const router = express.Router();

// CREATE SERVICE (FINAL)
router.post("/",protect,authorizeRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),
           upload.fields([
          { name: "thumbnail", maxCount: 1 },
          { name: "gallery", maxCount: 5 },
        
        ]),
  
        createService
    );

// GET → public
router.get("/", getAllServices);

router.put("/:id",protect,authorizeRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "gallery", maxCount: 5 },
  ]),
  updateService
);

// DELETE → protected
router.delete( "/:id",protect,authorizeRoles(ROLES.SUPER_ADMIN),deleteService);

export default router;