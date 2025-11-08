import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  // In a real app, you'd likely have a more robust way to handle this,
  // but for this environment, we'll throw an error.
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const callGemini = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to fetch response from the Gemini API.");
    }
}

export const explainCode = async (code: string): Promise<string> => {
  const prompt = `
    Analyze the following code snippet (which includes HTML, CSS, and JavaScript) from the perspective of a web developer.
    Provide a clear, concise, and structured explanation.
    
    Format your explanation into these sections:
    1.  **Summary:** A one-sentence overview of the component's purpose.
    2.  **Functionality:** Describe what the user sees and how they can interact with the rendered output.
    3.  **Code Breakdown:** Briefly explain the roles of the HTML structure, the CSS styling, and the JavaScript logic.
    
    Do not include any code blocks in your response. Keep the explanation high-level and easy to understand for someone with basic web development knowledge.

    Code to analyze:
    ---
    ${code}
    ---
  `;
  return callGemini(prompt);
};

export const generateCode = async (description: string): Promise<string> => {
    const prompt = `
        You are an expert web developer specializing in creating single-file HTML documents.
        Your task is to generate a complete, self-contained HTML document based on the user's description.
        
        Requirements:
        - The document must be a single HTML file with inline CSS within a <style> tag and JavaScript within a <script> tag.
        - The code should be functional, well-structured, and visually appealing.
        - It must be responsive and work well on different screen sizes.
        - Use semantic HTML tags where appropriate.
        - Ensure the page is accessible (e.g., use alt attributes for images, proper labels for forms).
        
        IMPORTANT: Your response must contain ONLY the raw HTML code. Do not include any explanations, comments, or markdown formatting like \`\`\`html.

        User's description:
        ---
        ${description}
        ---
    `;
    return callGemini(prompt);
};

export const improveCode = async (code: string): Promise<string> => {
    const prompt = `
        You are an expert web developer and code reviewer. Your task is to analyze and refactor the following single-file HTML code.
        The goal is to improve its quality without altering its core functionality.

        Apply the following improvements:
        - **Structure & Readability:** Improve the HTML structure and format the code for better readability.
        - **CSS:** Refactor CSS for better maintainability and use modern practices (e.g., CSS variables, flexbox/grid).
        - **JavaScript:** Make the JavaScript more efficient and robust. Add comments for complex logic.
        - **Accessibility:** Enhance accessibility by adding necessary ARIA attributes, alt tags, or semantic HTML.
        - **Performance:** Make minor performance optimizations where applicable.

        IMPORTANT: Your response must contain ONLY the complete, updated, raw HTML code. Do not include any explanations, comments outside of the code itself, or markdown formatting like \`\`\`html.

        Code to improve:
        ---
        ${code}
        ---
    `;
    return callGemini(prompt);
};
