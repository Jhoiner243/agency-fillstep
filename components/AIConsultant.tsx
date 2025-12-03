import { Loader2, Send, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslate } from '../hooks/use-translate';
import { generateProjectRoadmap } from '../services/geminiService';

export const AIConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { lang } = useTranslate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    const roadmap = await generateProjectRoadmap(input, lang);
    setResponse(roadmap);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-neutral-900/50 border border-neutral-800 p-8 md:p-12 rounded-2xl relative overflow-hidden backdrop-blur-sm">
      <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
        <Sparkles className="w-48 h-48 text-brand-accent" />
      </div>

      <div className="relative z-10">
        <h3 className="text-3xl font-display font-bold mb-4">Start with Intelligence</h3>
        <p className="text-neutral-400 mb-8 max-w-xl">
          Not sure where to begin? Tell our AI agent about your business bottleneck or software idea. 
          We'll generate an instant preliminary technical roadmap for you.
        </p>

        {!response ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative group">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ex: I want to automate my customer support ticket sorting using AI..."
                className="w-full bg-neutral-950 border border-neutral-800 text-white p-6 rounded-lg focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all min-h-[160px] resize-none text-lg font-light placeholder:text-neutral-600"
              />
              <div className="absolute bottom-4 right-4">
                <button
                  type="submit"
                  disabled={loading || !input}
                  className="bg-white text-black p-3 rounded-full hover:bg-brand-accent hover:text-white transition-all disabled:opacity-50 disabled:hover:bg-white"
                >
                  {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Send className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="prose prose-invert max-w-none">
              <div className="bg-neutral-950 border-l-2 border-brand-accent p-6 rounded-r-lg">
                <h4 className="text-brand-accent text-sm uppercase tracking-widest mb-4 font-bold">Your Strategic Roadmap</h4>
                <div className="text-neutral-300 whitespace-pre-line leading-relaxed font-light">
                  {response}
                </div>
              </div>
            </div>
            <button 
              onClick={() => { setResponse(null); setInput(''); }}
              className="mt-6 text-sm text-neutral-500 hover:text-white underline decoration-neutral-700 underline-offset-4"
            >
              Analyze another idea
            </button>
          </div>
        )}
      </div>
    </div>
  );
};