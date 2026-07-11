import fs from "fs";
import { parseCSV } from "../services/csv.service.js";
import { createBatches } from "../services/batch.service.js";
import { extractCRMData } from "../services/ai.service.js";

// ======================
// Preview CSV
// ======================
export const previewCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "CSV file is required",
      });
    }

    const rows = await parseCSV(req.file.path);

    const headers = rows.length ? Object.keys(rows[0]) : [];

    fs.unlinkSync(req.file.path);

    return res.json({
      success: true,
      totalRows: rows.length,
      headers,
      preview: rows.slice(0, 20),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// Import CSV
// ======================
export const importCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "CSV file is required",
      });
    }

    const rows = await parseCSV(req.file.path);

    const batches = createBatches(rows, 50);

    let importedRecords = [];
    let skippedRecords = [];

    for (const batch of batches) {
      try {
        const result = await extractCRMData(batch);

        result.forEach((record) => {
          if (record.email || record.mobile_without_country_code) {
            importedRecords.push(record);
          } else {
            skippedRecords.push(record);
          }
        });
      } catch (err) {
        console.error(err);
        skippedRecords.push(...batch);
      }
    }

    fs.unlinkSync(req.file.path);

    return res.json({
      success: true,
      totalImported: importedRecords.length,
      totalSkipped: skippedRecords.length,
      records: importedRecords,
      skipped: skippedRecords,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};