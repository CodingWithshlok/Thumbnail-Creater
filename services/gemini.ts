import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface GenerateThumbnailParams {
  title: string;
  imageFile: File;
}

// Helper to convert File to Base64
const fileToGlobalBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the Data-URL declaration (e.g. "data:image/png;base64,")
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateThumbnail = async ({ title, imageFile }: GenerateThumbnailParams): Promise<string> => {
  try {
    const base64Image = await fileToGlobalBase64(imageFile);
    
    // Construct a vivid, detailed prompt for the model
    const prompt = `
      Create a professional, high-quality YouTube thumbnail (16:9 aspect ratio).
      
      INPUTS:
      1. Video Title: "${title}"
      2. Reference Image: See the attached image of the YouTuber.

      INSTRUCTIONS:
      - Composition: Place the YouTuber from the reference image prominently in the foreground (left or right side). Ensure the subject is well-lit and separated from the background.
      - Facial Expression: Modify the YouTuber's facial expression to match the emotional tone of the title "${title}" (e.g., if the title is shocking, make them look shocked; if exciting, make them look ecstatic).
      - Typography: Integrate the text "${title}" into the image. Use bold, massive, sans-serif fonts. The text should be legible, have high contrast against the background (white or yellow text often works well), and maybe have a drop shadow or outer glow.
      - Style: The overall aesthetic should be "Clickbait" style but professional. Use high saturation, vibrant colors, cinematic depth of field (blurred background), and dramatic lighting (rim lighting, glows).
      - Background: Create a compelling, relevant background that fits the theme of the title but doesn't distract from the text and the person.
      
      OUTPUT:
      - A single high-quality image with a 16:9 aspect ratio.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              data: base64Image,
              mimeType: imageFile.type || 'image/png'
            }
          }
        ]
      },
      config: {
        imageConfig: {
            aspectRatio: "16:9",
        }
      }
    });

    // Parse response for image
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated.");
  } catch (error) {
    console.error("Error generating thumbnail:", error);
    throw error;
  }
};