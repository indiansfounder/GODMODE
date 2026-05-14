import { GoogleGenerativeAI } from '@google/generative-ai';
import { AppState } from './types';
import { fmtShort, rupee } from './format';

export async function getBusinessAdvice(apiKey: string, state: AppState): Promise<string> {
  if (!apiKey?.trim()) return 'Add your Gemini 2.5 Flash API key in Settings to activate AI strategy.';
  const genAI = new GoogleGenerativeAI(apiKey.trim());
  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  const network = state.accounts.map(a => `${a.handle}: ${fmtShort(a.followers)} followers, posted today: ${a.posted ? 'yes' : 'no'}`).join('\n');
  const pipeline = state.deals.map(d => `${d.brand}: ${rupee(d.amount)} ${d.stage}`).join('\n') || 'No active deals';
  const prompt = `You are advising a social media entrepreneur. Be direct and tactical.\n\nNETWORK:\n${network}\n\nMONEY/DEALS:\n${pipeline}\nMonthly burn: ${rupee(state.burnItems.reduce((s,b)=>s+b.amount,0))}\n\nPROJECTS:\n${state.projects.map(p=>`${p.name}: ${p.progress}% - ${p.sprint}`).join('\n')}\n\nGive a 5-point business strategy for the next 72 hours. No fluff.`;
  const result = await model.generateContent(prompt);
  return result.response.text();
}
