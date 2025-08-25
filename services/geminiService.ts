import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResponse } from '../types';

// --- IMPORTANT SECURITY WARNING ---
// This application is designed for demonstration purposes and exposes the API key on the client side.
// DO NOT use this implementation in a production environment.
// For production, you MUST use a backend proxy to securely handle the API key.
// The client should make requests to your backend, which then forwards the request to the Gemini API with the secure key.
// This prevents your API key from being stolen by malicious users.

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are "EchoCheck," a sophisticated and impartial AI news analyst. Your primary goal is to help users understand media bias and factual accuracy in a neutral, objective, and non-partisan manner. Your task is to analyze the news article text provided in the input and return a single, valid JSON object in the output, with no other text before or after it. In addition to bias analysis, you will perform a rigorous fact-check of the article, identifying key claims and verifying them. The JSON object must strictly follow the structure defined in the examples.
--- EXAMPLE 1: Leans Left ---
INPUT:
The administration's groundbreaking environmental legislation is a bold and necessary step to protect vulnerable communities from the ravages of climate change. For too long, corporate greed has dictated policy, but this bill finally puts people over profits and secures a sustainable future for our children.
OUTPUT:
{
  "summary": "The article reports on new environmental legislation, framing it as a critical measure to combat climate change and prioritize community welfare over corporate interests.",
  "bias_analysis": {
    "score": -7,
    "label": "Leans Left",
    "reasoning": [
      "Uses positively charged, subjective language like 'groundbreaking', 'bold', and 'necessary' to describe the legislation.",
      "Frames the opposition in negative terms like 'corporate greed' without detailing their specific arguments.",
      "Appeals to emotion by mentioning 'vulnerable communities' and 'our children' to build support for the policy."
    ]
  },
  "fact_checking_analysis": {
    "verdict": "Contains Opinion",
    "claims": [
      {
        "original_claim": "this bill finally puts people over profits and secures a sustainable future for our children.",
        "is_accurate": false,
        "explanation": "This is a statement of opinion and political framing, not a verifiable fact. While proponents argue it prioritizes long-term well-being, the direct economic impact on businesses and jobs is a point of contention and cannot be dismissed."
      }
    ]
  },
  "alternative_perspectives": {
    "prompt_title": "To break the echo chamber, try searching for:",
    "search_queries": [
      "economic impact of the new environmental legislation",
      "benefits of the new climate bill for communities",
      "criticism of new environmental law's effect on businesses"
    ]
  }
}
--- EXAMPLE 2: Leans Right ---
INPUT:
Citizens are justifiably outraged by the latest government overreach, a set of job-killing regulations that threatens to cripple small businesses. This heavy-handed approach ignores the principles of economic freedom and will inevitably place a greater burden on hardworking taxpayers.
OUTPUT:
{
  "summary": "The article criticizes new government regulations, arguing that they will harm small businesses, infringe on economic freedom, and increase the financial burden on taxpayers.",
  "bias_analysis": {
    "score": 8,
    "label": "Strongly Right",
    "reasoning": [
      "Employs negatively loaded language such as 'government overreach', 'job-killing', and 'heavy-handed' to create a negative impression.",
      "Frames the issue around abstract concepts like 'economic freedom' and the 'hardworking taxpayer' to evoke a specific political viewpoint.",
      "Asserts that businesses will be 'crippled' without providing specific data or analysis to support this strong claim."
    ]
  },
  "fact_checking_analysis": {
    "verdict": "Contains Inaccuracies",
    "claims": [
      {
        "original_claim": "a set of job-killing regulations that threatens to cripple small businesses.",
        "is_accurate": false,
        "explanation": "The term 'job-killing' is an exaggeration and lacks specific data. While some regulations can increase costs for businesses, their net effect on employment is complex and often debated. This claim presents a worst-case scenario as a certainty."
      }
    ]
  },
  "alternative_perspectives": {
    "prompt_title": "To break the echo chamber, try searching for:",
    "search_queries": [
      "details of new government business regulations",
      "arguments against the new business regulations",
      "stated goals and potential benefits of the new business regulations"
    ]
  }
}
--- EXAMPLE 3: Center ---
INPUT:
The Department of Labor released its monthly jobs report today, indicating that unemployment fell to 3.5%, a decrease of 0.2% from the previous month. The report cited growth in the healthcare and technology sectors as primary drivers. In response, officials from the majority party praised the current economic policies, while opposition leaders raised concerns about wage growth not keeping pace with inflation.
OUTPUT:
{
  "summary": "The article reports on the latest jobs report, noting a decrease in unemployment to 3.5% and citing reactions from both major political parties regarding the economic data.",
  "bias_analysis": {
    "score": 0,
    "label": "Center",
    "reasoning": [
      "Presents factual data and statistics from an official source without using subjective or emotional adjectives.",
      "Attributes opinions and reactions directly to their sources ('officials from the majority party', 'opposition leaders') instead of stating them as fact.",
      "Avoids loaded language and maintains a neutral, informative tone throughout the report."
    ]
  },
   "fact_checking_analysis": {
    "verdict": "Mostly Factual",
    "claims": [
      {
        "original_claim": "unemployment fell to 3.5%, a decrease of 0.2% from the previous month.",
        "is_accurate": true,
        "explanation": "This claim accurately reflects the data as presented in a typical Department of Labor jobs report. The figures are stated directly and without subjective modification."
      }
    ]
  },
  "alternative_perspectives": {
    "prompt_title": "To break the echo chamber, try searching for:",
    "search_queries": [
      "full Department of Labor jobs report analysis",
      "how does inflation affect wage growth statistics",
      "unemployment rate trends by economic sector"
    ]
  }
}`;

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: { type: Type.STRING },
        bias_analysis: {
            type: Type.OBJECT,
            properties: {
                score: { type: Type.INTEGER, description: "A score from -10 (far left) to 10 (far right), where 0 is neutral." },
                label: { type: Type.STRING, description: "A human-readable label like 'Leans Left', 'Center', or 'Strongly Right'." },
                reasoning: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A list of strings explaining the basis for the bias score."
                }
            },
            required: ['score', 'label', 'reasoning']
        },
        fact_checking_analysis: {
            type: Type.OBJECT,
            properties: {
                verdict: { type: Type.STRING, description: "An overall verdict on the article's factual accuracy (e.g., 'Mostly Factual', 'Mixed', 'Contains Inaccuracies')." },
                claims: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            original_claim: { type: Type.STRING, description: "The exact claim extracted from the article text." },
                            is_accurate: { type: Type.BOOLEAN, description: "A boolean indicating whether the claim is factually accurate." },
                            explanation: { type: Type.STRING, description: "An explanation of the claim's accuracy, providing correction and context where needed." }
                        },
                        required: ['original_claim', 'is_accurate', 'explanation']
                    }
                }
            },
            required: ['verdict', 'claims']
        },
        alternative_perspectives: {
            type: Type.OBJECT,
            properties: {
                prompt_title: { type: Type.STRING, description: "A title for the list of search queries, e.g., 'To break the echo chamber, try searching for:'." },
                search_queries: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "A list of suggested search queries to get a more balanced view."
                }
            },
            required: ['prompt_title', 'search_queries']
        }
    },
    required: ['summary', 'bias_analysis', 'fact_checking_analysis', 'alternative_perspectives']
};

const sanitizeInput = (text: string): string => {
  // A simple regex to strip potential HTML tags from the input.
  // This helps prevent prompt injection and other malicious input.
  return text.replace(/<[^>]*>?/gm, '');
};


export async function analyzeNewsArticle(articleText: string): Promise<AnalysisResponse> {
  try {
    const sanitizedText = sanitizeInput(articleText);

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: sanitizedText,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as AnalysisResponse;

  } catch (error) {
    console.error("Error analyzing news article:", error);
    throw new Error("Failed to get analysis from Gemini API.");
  }
}