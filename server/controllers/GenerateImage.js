import * as dotenv from "dotenv";
import OpenAI from "openai";
import { createError } from "../error.js";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const generateImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    const response = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
    });

    const generatedImage = response.data[0].b64_json;

    res.status(200).json({ photo: generatedImage });
  } catch (error) {
    console.log(error);

    next(
      createError(
        error.status || 500,
        error?.response?.data?.error?.message || error.message
      )
    );
  }
};