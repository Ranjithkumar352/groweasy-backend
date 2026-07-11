import { extractCRMData } from "./services/ai.service.js";

const sample = [
  {
    timestamp: "2025-09-21",
    firstName: "John Doe",
    email: "john@gmail.com",
    phone: "9876543210",
  },
];

const result = await extractCRMData(sample);

console.log(JSON.stringify(result, null, 2));