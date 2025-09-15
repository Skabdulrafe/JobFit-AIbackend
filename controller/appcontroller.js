
import { extractTextFromPDF } from "../utils/extractTextFromPDF.js"
import { matchResumeToJD } from "../utils/matchResumeToJD.js"
export const appcontroller = async (req, res) => {
  try {
    // Use req.file.buffer for single upload
    let fileBuffer = req.file.buffer;  
    let jd = req.body.jdText;
    if (!fileBuffer) {
      return res.status(400).json({ error: "No PDF uploaded" });
    }

    // Extract text from PDF buffer
     let resumeText = await extractTextFromPDF(fileBuffer);
    // console.log(resumeText)

    // Match resume text with JD
   
    const result = await matchResumeToJD(resumeText, jd);
console.log(result)
    if (result) {
      res.json({ result });
    } else {
      res.status(401).json({ status: "error" });
    }
  }
 catch (error) {
     console.error(error);
    res.status(500).json({ error: "Server error" });
} };
