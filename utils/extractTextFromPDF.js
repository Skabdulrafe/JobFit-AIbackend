// // // // import pdfParse from "pdf-parse";

// // // // /**
// // // //  * Extract text from a PDF buffer safely
// // // //  * @param {Buffer} fileBuffer
// // // //  * @returns {Promise<string>}
// // // //  */
// // // // export async function extractTextFromPDF(fileBuffer) {
// // // //   if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
// // // //     console.error("Invalid buffer provided");
// // // //     return "";
// // // //   }

// // // //   try {
// // // //     const data = await pdfParse(fileBuffer);
// // // //     return data.text || "";
// // // //   } catch (err) {
// // // //     console.error("Error parsing PDF buffer:", err);
// // // //     return "";
// // // //   }
// // // // }
// // // //import pdfParse from "pdf-parse";

// // // // /**
// // // //  * Extract text from a PDF buffer safely
// // // //  * @param {Buffer} fileBuffer
// // // //  * @returns {Promise<string>}
// // // //  */
// // // // export async function extractTextFromPDF(fileBuffer) {
// // // //   try {
// // // //     // Ensure it's really a Buffer
// // // //     if (!fileBuffer || !(fileBuffer instanceof Buffer)) {
// // // //       throw new Error("Invalid buffer provided to extractTextFromPDF");
// // // //     }

// // // //     const data = await pdfParse(fileBuffer); // 👈 pdf-parse works with Buffer
// // // //     return data.text?.trim() || "";
// // // //   } catch (err) {
// // // //     console.error("Error parsing PDF buffer:", err.message);
// // // //     return "";
// // // //   }
// // // // }
// // // import pdfParse from "pdf-parse";

// // // export async function extractTextFromPDF(fileBuffer) {
// // //   if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
// // //     console.error("Invalid file buffer provided to extractTextFromPDF");
// // //     return "";
// // //   }

// // //   try {
// // //     const data = await pdfParse(fileBuffer); // use buffer, not fs path
// // //     return data.text || "";
// // //   } catch (error) {
// // //     console.error("Error extracting PDF text:", error);
// // //     return "";
// // //   }
// // // }
// // //import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.js";
// // //import * as pdfjsLib from "pdfjs-dist";
// // import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';
// // GlobalWorkerOptions.workerSrc = 'pdfjs-dist/build/pdf.worker.min.js';


// // export async function extractTextFromPDF(fileBuffer) {
// //   const loadingTask = pdfjsLib.getDocument({ data: fileBuffer });
// //   const pdf = await loadingTask.promise;

// //   let fullText = "";

// //   for (let i = 1; i <= pdf.numPages; i++) {
// //     const page = await pdf.getPage(i);
// //     const content = await page.getTextContent();
// //     const strings = content.items.map(item => item.str);
// //     fullText += strings.join(" ") + "\n\n";
// //   }

// //   return fullText;
// // }

// // // Example usage
// // (async () => {
// //   // r is your <Buffer 25 50 44 46 ... >
// //   const text = await extractTextFromPDF(fileBuffer);
// //   console.log("Extracted text:\n", text);
// // })();
// // import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';
// // GlobalWorkerOptions.workerSrc = 'pdfjs-dist/build/pdf.worker.min.js';

// // export async function extractTextFromPDF(fileBuffer) {
// //   if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
// //     throw new Error("Invalid file buffer provided to extractTextFromPDF");
// //   }

// //   const loadingTask = getDocument({ data: fileBuffer });
// //   const pdf = await loadingTask.promise;

// //   let fullText = "";
// //   for (let i = 1; i <= pdf.numPages; i++) {
// //     const page = await pdf.getPage(i);
// //     const content = await page.getTextContent();
// //     const strings = content.items.map(item => item.str);
// //     fullText += strings.join(" ") + "\n\n";
// //   }

// //   return fullText;
// // }
// import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';
// GlobalWorkerOptions.workerSrc = 'pdfjs-dist/build/pdf.worker.min.js';

// export async function extractTextFromPDF(fileBuffer) {
//   if (!fileBuffer || !Buffer.isBuffer(fileBuffer)) {
//     throw new Error("Invalid file buffer provided to extractTextFromPDF");
//   }

//   // Convert Buffer to Uint8Array
//   const uint8Array = new Uint8Array(fileBuffer);

//   const loadingTask = getDocument({ data: uint8Array });
//   const pdf = await loadingTask.promise;

//   let fullText = "";
//   for (let i = 1; i <= pdf.numPages; i++) {
//     const page = await pdf.getPage(i);
//     const content = await page.getTextContent();
//     const strings = content.items.map(item => item.str);
//     fullText += strings.join(" ") + "\n\n";
//   }

//   return fullText;
// }
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

export async function extractTextFromPDF(fileBuffer) {
  const uint8Array = new Uint8Array(fileBuffer);

  const loadingTask = getDocument({ data: uint8Array, disableWorker: true });
  const pdf = await loadingTask.promise;

  let fullText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    fullText += content.items.map(item => item.str).join(" ") + "\n\n";
  }

  return fullText;
}
