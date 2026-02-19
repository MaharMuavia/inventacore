import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const hasApiKey = !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);

const plugins = [];
let model: string | undefined = undefined;

// Only initialize the Google AI plugin if the API key is available.
if (hasApiKey) {
  plugins.push(googleAI());
  model = 'googleai/gemini-pro';
}

export const ai = genkit({
  plugins: plugins,
  model: model,
});
