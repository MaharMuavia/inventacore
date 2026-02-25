'use server';
/**
 * @fileOverview A demo AI Data Analyst tool that showcases InventaCore's capabilities.
 *
 * - aiDataAnalystDemo - A function that handles the AI Data Analyst demo process.
 * - AIDataAnalystDemoInput - The input type for the aiDataAnalystDemo function.
 * - AIDataAnalystDemoOutput - The return type for the aiDataAnalystDemo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDataAnalystDemoInputSchema = z.object({
  query: z.string().describe('The query to be answered by the AI Data Analyst.'),
});
export type AIDataAnalystDemoInput = z.infer<typeof AIDataAnalystDemoInputSchema>;

const AIDataAnalystDemoOutputSchema = z.object({
  answer: z.string().describe('The answer from the AI Data Analyst.'),
});
export type AIDataAnalystDemoOutput = z.infer<typeof AIDataAnalystDemoOutputSchema>;

// Get API key status at module level
const hasApiKey = !!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);
const OUT_OF_SCOPE_REPLY =
  'Sorry, I can only help with questions about the InventaCore app and services.';
const GENERIC_FAILURE_REPLY =
  'Sorry, I am unable to answer right now. Please try again with a question about our app or services.';
const MODEL_CANDIDATES = [
  process.env.GEMINI_MODEL,
  'googleai/gemini-2.5-flash',
  'googleai/gemini-2.0-flash',
  'googleai/gemini-1.5-flash',
];
const APP_SERVICES_CONTEXT = `
Company:
- InventaCore is an AI and Data Science company.

Main Services:
- Data Analysis: data cleaning, exploratory data analysis (EDA), dashboards, reporting.
- Machine Learning: predictive modeling, classification, forecasting, evaluation, deployment.
- AI / LLM Tools: chatbots, assistants, workflow automation, document-aware AI systems.
- Inventory & Sales System: inventory tracking, sales analytics, reporting, automation.
- Website Development: modern responsive websites and business web apps.

Important Pages:
- About: /about
- Team: /team
- Services: /services/*
- Portfolio: /portfolio
- Pricing: /pricing
- Free Consultation: /free-consultation
- Custom Quote: /custom-quote
- Contact: /contact

Guidance:
- If users need pricing details, direct them to /pricing and /custom-quote.
- If users need to start a project, direct them to /free-consultation or /contact.
`;
const APP_SCOPE_PATTERNS = [
  /\binventacore\b/i,
  /\bapp\b/i,
  /\bwebsite\b/i,
  /\bservice(s)?\b/i,
  /\babout\b/i,
  /\bteam\b/i,
  /\bportfolio\b/i,
  /\bpricing\b/i,
  /\bprice\b/i,
  /\bquote\b/i,
  /\bconsultation\b/i,
  /\bcontact\b/i,
  /\bdata analysis\b/i,
  /\bmachine learning\b/i,
  /\bai\b/i,
  /\bllm\b/i,
  /\binventory\b/i,
  /\bsales\b/i,
  /\bchatbot\b/i,
];

// Define flow and prompt only if API key exists
let aiDataAnalystDemoFlow: ((input: AIDataAnalystDemoInput) => Promise<AIDataAnalystDemoOutput>) | undefined;

function normalizeModelRef(rawModel?: string): string | undefined {
  const value = rawModel?.trim();
  if (!value) return undefined;
  return value.includes('/') ? value : `googleai/${value}`;
}

function getModelCandidates(): string[] {
  const normalized = MODEL_CANDIDATES
    .map(model => normalizeModelRef(model))
    .filter((model): model is string => !!model);
  return [...new Set(normalized)];
}

function isModelNotFoundError(error: unknown): boolean {
  const message = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    message.includes('404') ||
    (message.includes('model') && message.includes('not found')) ||
    message.includes('models/') && message.includes('is not found')
  );
}

function isInScopeQuery(query: string): boolean {
  return APP_SCOPE_PATTERNS.some(pattern => pattern.test(query));
}

if (hasApiKey) {
  const PromptInputSchema = AIDataAnalystDemoInputSchema.extend({
    appContext: z.string(),
  });

  const prompt = ai.definePrompt({
    name: 'aiDataAnalystDemoPrompt',
    input: {schema: PromptInputSchema},
    output: {schema: AIDataAnalystDemoOutputSchema},
    prompt: `You are the InventaCore assistant for website visitors.

Only answer questions about InventaCore app/website, pages, and services from the context below.
If the user's question is outside this scope, respond exactly with:
${OUT_OF_SCOPE_REPLY}

Never mention internal errors, API keys, model names, or stack traces.
Keep answers concise, useful, and business-friendly.

Context:
{{{appContext}}}

User question:
{{{query}}}`,
  });

  aiDataAnalystDemoFlow = ai.defineFlow(
    {
      name: 'aiDataAnalystDemoFlow',
      inputSchema: AIDataAnalystDemoInputSchema,
      outputSchema: AIDataAnalystDemoOutputSchema,
    },
    async input => {
      for (const model of getModelCandidates()) {
        try {
          const {output} = await prompt(
            {
              ...input,
              appContext: APP_SERVICES_CONTEXT,
            },
            {model}
          );

          if (output?.answer?.trim()) {
            return {answer: output.answer.trim()};
          }
        } catch (error) {
          if (!isModelNotFoundError(error)) {
            return {answer: GENERIC_FAILURE_REPLY};
          }
        }
      }

      return {answer: GENERIC_FAILURE_REPLY};
    }
  );
}

export async function aiDataAnalystDemo(
  input: AIDataAnalystDemoInput
): Promise<AIDataAnalystDemoOutput> {
  const query = input.query.trim();
  if (!query || !isInScopeQuery(query)) {
    return {answer: OUT_OF_SCOPE_REPLY};
  }

  if (!hasApiKey || !aiDataAnalystDemoFlow) {
    return {answer: GENERIC_FAILURE_REPLY};
  }

  try {
    return await aiDataAnalystDemoFlow({query});
  } catch {
    return {answer: GENERIC_FAILURE_REPLY};
  }
}
