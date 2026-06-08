import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:9525/api/v1";

export const sendMessageToAI = async (message) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/ai/ask`, {
      question: message,
      difficulty: "intermediate",
    });

    // Backend returns { success, data: { explanation, steps, ... } }
    const data = response.data?.data;

    // Build a readable text response from the structured AI result
    let text = "";
    if (data?.explanation) text += data.explanation;
    if (data?.analogy) text += `\n\nAnalogy: ${data.analogy}`;
    if (data?.realLifeExample) text += `\n\nReal-Life Example: ${data.realLifeExample}`;
    if (Array.isArray(data?.keyPoints) && data.keyPoints.length > 0) {
      text += `\n\nKey Points:\n` + data.keyPoints.map((p, i) => `${i + 1}. ${p}`).join("\n");
    }

    return {
      success: true,
      data: text || "I received your question but could not generate a response.",
    };
  } catch (error) {
    console.error("AI Service Error:", error);
    throw new Error(error.response?.data?.message || "Failed to communicate with AI");
  }
};
