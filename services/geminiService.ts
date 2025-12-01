import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EstimationRequest, EstimationResult, Designer } from "../types";
import { DESIGNERS } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const estimateProject = async (request: EstimationRequest): Promise<EstimationResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  // Create a condensed string of designers for the prompt context
  const designerContext = DESIGNERS.map(d => 
    `- ID: ${d.id}, Name: ${d.name} (${d.alias}), Role: ${d.role}, Skills: ${d.specialties.join(', ')}, Status: ${d.isAvailable ? 'Available' : 'Busy'}`
  ).join('\n');

  const prompt = `
    You are a Senior Project Manager for a Design Team. 
    Analyze the following project request and provide a work estimation.
    
    Project Request:
    - Type: ${request.projectType}
    - Page Count/Scope: ${request.pageCount}
    - Complexity: ${request.complexity}
    - Description: ${request.description}

    Available Team Context:
    ${designerContext}

    Task:
    1. Estimate the time (in days) for each phase: Style Proposal, Production/Design, Communication/Meetings, Internal Review, and QA/Dev Handover.
    2. Recommend 1-3 suitable designers from the list based on their skills and the project needs. Prioritize 'Available' designers but include 'Busy' ones if they are a perfect match for the skill set (e.g., 3D or Illustration).
    3. Provide a short reasoning string.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      timeline: {
        type: Type.OBJECT,
        properties: {
          styleProposal: { type: Type.NUMBER, description: "Days for style exploration" },
          production: { type: Type.NUMBER, description: "Days for main design production" },
          communication: { type: Type.NUMBER, description: "Days for meetings and client comms" },
          review: { type: Type.NUMBER, description: "Days for internal and client reviews" },
          qaAndHandover: { type: Type.NUMBER, description: "Days for design QA and dev handover" },
          totalDays: { type: Type.NUMBER, description: "Sum of all days" },
        },
        required: ["styleProposal", "production", "communication", "review", "qaAndHandover", "totalDays"]
      },
      recommendedDesignerIds: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "IDs of the recommended designers"
      },
      reasoning: {
        type: Type.STRING,
        description: "Brief explanation of the timeline and designer choice"
      }
    },
    required: ["timeline", "recommendedDesignerIds", "reasoning"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2, // Low temperature for more consistent estimation
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as EstimationResult;
  } catch (error) {
    console.error("AI Estimation Error:", error);
    // Fallback mock response in case of API failure or missing key
    return {
      timeline: {
        styleProposal: 2,
        production: Math.max(1, request.pageCount * 0.5),
        communication: 1,
        review: 1,
        qaAndHandover: 1,
        totalDays: 5 + Math.max(1, request.pageCount * 0.5)
      },
      recommendedDesignerIds: ['d1', 'd3'],
      reasoning: "AI Service unavailable. Showing fallback estimation based on basic heuristics."
    };
  }
};
