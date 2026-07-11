import { Router } from "express";
import upload from "../config/multer.js";

import {
  previewCSV,
  importCSV,
} from "../controllers/upload.controller.js";

const router = Router();

router.post(
  "/preview",
  upload.single("file"),
  previewCSV
);

router.post(
  "/import",
  upload.single("file"),
  importCSV
);

export default router;