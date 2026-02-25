import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const hasApiKey = !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
const DEFAULT_GEMINI_MODEL = 'googleai/gemini-2.5-flash';

const plugins = [];
let model: string | undefined = undefined;

function normalizeModelRef(rawModel?: string): string {
  const value = rawModel?.trim();
  if (!value) return DEFAULT_GEMINI_MODEL;
  return value.includes('/') ? value : `googleai/${value}`;
}

// Only initialize the Google AI plugin if the API key is available.
if (hasApiKey) {
  plugins.push(googleAI());
  model = normalizeModelRef(process.env.GEMINI_MODEL);
}

export const ai = genkit({
  plugins: plugins,
  model: model,
});
