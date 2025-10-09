import * as functions from "firebase-functions";
import axios from "axios";

const API_URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=";

export const callGemini = functions.https.onCall(async (data, context) => {
  // 1. Make sure the user is logged in
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "You must be logged in to call this function.",
    );
  }

  // 2. Securely get the API key from the backend environment
  const apiKey = process.env.GEMINI_KEY;

  const apiUrl = `${API_URL_BASE}${apiKey}`;
  const payload = data.payload; // This is the data sent from your app

  // 3. Call the Gemini API from the backend
  try {
    const response = await axios.post(apiUrl, payload);
    // 4. Send the result back to your app
    return response.data;
  } catch (error: any) {
    console.error("Error calling Gemini API:", error.message);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to call Gemini API.",
    );
  }
});