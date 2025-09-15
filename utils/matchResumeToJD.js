
import dotenv from "dotenv";
dotenv.config();
import { HfInference } from "@huggingface/inference";
dotenv.config();
// Initialize Hugging Face client with your API key
const hf = new HfInference(process.env.HF_API_KEY);
export const matchResumeToJD = async (resumeText, jd) => {
  const response = await hf.chatCompletion({
    model: "HuggingFaceH4/zephyr-7b-beta", // you can choose another chat model from HF
    messages: [
      { role: "system", content: "You are a resume-job matcher AI." },
      {
        role: "user",
        content: `Compare resume:\n${resumeText}\n\nwith job description:\n${jd}\n\nReturn match percentage, missing skills, and suggestions.`
      }
    ]
  });

  // Hugging Face returns choices similar to OpenAI
  return response.choices[0].message.content;
};
