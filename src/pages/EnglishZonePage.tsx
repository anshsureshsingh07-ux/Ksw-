import React, { useState } from 'react';
import {
  Languages,
  Volume2,
  BookOpen,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  VolumeX,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ENGLISH_ZONE_CONTENT } from '../data/initialData';

export const EnglishZonePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'vocab' | 'grammar' | 'speaking'>('daily');
  const [playingPhraseIdx, setPlayingPhraseIdx] = useState<number | null>(null);

  // Audio Speech Synthesis for pronunciation
  const speakText = (text: string, idx?: number) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.lang = 'en-US';
      if (idx !== undefined) setPlayingPhraseIdx(idx);

      utterance.onend = () => {
        setPlayingPhraseIdx(null);
      };
      utterance.onerror = () => {
        setPlayingPhraseIdx(null);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="english-zone-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-indigo-950 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 inline-flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5" /> Spoken English & Fluency Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            English Zone
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Speak confidently at school, debates, and exam interviews. Master everyday conversational sentences, audio pronunciations, mnemonic vocabulary, and error-free grammar rules.
          </p>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl max-w-xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('daily')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
            activeTab === 'daily'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Daily-Use Sentences
        </button>
        <button
          onClick={() => setActiveTab('vocab')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
            activeTab === 'vocab'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Vocabulary Builder
        </button>
        <button
          onClick={() => setActiveTab('grammar')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
            activeTab === 'grammar'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Grammar Rules
        </button>
        <button
          onClick={() => setActiveTab('speaking')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
            activeTab === 'speaking'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Speaking Practice
        </button>
      </div>

      {/* TAB 1: DAILY USE SENTENCES */}
      {activeTab === 'daily' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              Everyday English Conversational Phrases
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              Click audio button to listen to clear pronunciation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ENGLISH_ZONE_CONTENT.dailyPhrases.map((phrase, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-indigo-300 transition-colors flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {phrase.context}
                  </span>
                  <h4 className="text-base font-bold text-slate-900">
                    "{phrase.english}"
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    {phrase.hindi}
                  </p>
                </div>

                <button
                  onClick={() => speakText(phrase.english, idx)}
                  className={`p-3 rounded-xl transition-all shrink-0 ${
                    playingPhraseIdx === idx
                      ? 'bg-indigo-600 text-white animate-pulse'
                      : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  }`}
                  title="Listen Pronunciation"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: VOCABULARY BUILDER */}
      {activeTab === 'vocab' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            High-Yield Vocabulary with Mnemonics & Phonetics
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGLISH_ZONE_CONTENT.vocabulary.map((vocab, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-2xl font-black text-slate-900">{vocab.word}</h4>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {vocab.type}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-indigo-600 font-medium">
                      {vocab.phonetic}
                    </span>
                  </div>

                  <button
                    onClick={() => speakText(vocab.word)}
                    className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="text-xs text-slate-700 space-y-2">
                  <p>
                    <strong className="text-slate-900">Meaning:</strong> {vocab.meaning}
                  </p>
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/80 text-amber-900">
                    <strong>💡 Mnemonic Memory Trick:</strong> {vocab.mnemonic}
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-600 italic">
                    <strong>Example:</strong> "{vocab.example}"
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: GRAMMAR RULES */}
      {activeTab === 'grammar' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900">
            Common Board & Spoken Grammar Confusion Fixed
          </h3>

          <div className="space-y-4">
            {ENGLISH_ZONE_CONTENT.grammarRules.map((rule, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
              >
                <h4 className="text-base font-bold text-slate-900 text-indigo-700">
                  {idx + 1}. {rule.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {rule.rule}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 space-y-1">
                    <span className="font-bold text-rose-700">❌ Incorrect / Avoid:</span>
                    <p className="font-mono">{rule.wrongExample}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-1">
                    <span className="font-bold text-emerald-700">✅ Correct Form:</span>
                    <p className="font-mono">{rule.rightExample}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SPEAKING PRACTICE */}
      {activeTab === 'speaking' && (
        <div className="space-y-6">
          <h3 className="text-base font-bold text-slate-900">
            Interactive Classroom & Speech Scenarios
          </h3>

          <div className="space-y-6">
            {ENGLISH_ZONE_CONTENT.speakingScenarios.map((scenario, sIdx) => (
              <div
                key={sIdx}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    Dialogue Scenario
                  </span>
                  <h4 className="text-lg font-bold text-slate-900 mt-1">
                    {scenario.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{scenario.prompt}</p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100">
                  {scenario.sampleDialogue.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                        line.speaker === 'Student' || line.speaker === 'You'
                          ? 'bg-indigo-50/70 border-indigo-200 text-indigo-950'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="space-y-1 text-xs sm:text-sm">
                        <span className="font-bold text-xs uppercase tracking-wider text-indigo-700">
                          {line.speaker}:
                        </span>
                        <p>{line.text}</p>
                      </div>

                      <button
                        onClick={() => speakText(line.text)}
                        className="p-2 rounded-lg bg-white text-indigo-700 hover:bg-indigo-100 shadow-2xs shrink-0 transition-colors"
                        title="Listen Line"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
