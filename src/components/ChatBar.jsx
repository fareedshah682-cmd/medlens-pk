import { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle, X, Send, ChevronDown, Sparkles,
  User, Bot, Loader2, ShieldCheck, SkipForward,
  Mic, MicOff, Volume2, VolumeX
} from 'lucide-react';
import { buildAnalysisContext, renderMarkdown, getSuggestedQuestions } from '../utils/chatUtils';

const CONDITIONS = ['Diabetes', 'Hypertension', 'Kidney Disease', 'Pregnancy', 'Liver Disease', 'Heart Disease', 'Asthma'];

/* ───── Permission Card ───── */
function PermissionCard({ onSubmit, onSkip }) {
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [conditions, setConditions] = useState([]);

  function toggleCondition(c) {
    setConditions((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);
  }

  return (
    <div className="mx-3 mb-3 p-3.5 rounded-xl bg-slate-800/80 border border-emerald-500/30 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-semibold text-white">Better answers with your profile</p>
        </div>
        <button onClick={onSkip} className="text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-[11px] text-slate-400 leading-relaxed">
        Optional — your info stays in browser memory only, never stored or sent anywhere except the AI for this session.
      </p>

      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Age</label>
          <input type="number" placeholder="e.g. 35" value={age} onChange={(e) => setAge(e.target.value)} min="1" max="120"
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors" />
        </div>
        <div className="flex-1">
          <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Weight (kg)</label>
          <input type="number" placeholder="e.g. 70" value={weight} onChange={(e) => setWeight(e.target.value)} min="1" max="300"
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors" />
        </div>
      </div>

      <div>
        <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Known Conditions</label>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {CONDITIONS.map((c) => (
            <button key={c} onClick={() => toggleCondition(c)}
              className={`px-2 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                conditions.includes(c) ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300' : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:border-slate-500'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button onClick={() => onSubmit({ age: age ? parseInt(age) : null, weight: weight ? parseFloat(weight) : null, conditions })}
          className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer">
          Save & Continue
        </button>
        <button onClick={onSkip}
          className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 text-xs font-semibold transition-colors cursor-pointer">
          Skip
        </button>
      </div>
    </div>
  );
}

/* ───── Typing Indicator ───── */
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-3">
      <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0">
        <Bot className="w-3.5 h-3.5 text-emerald-400" />
      </div>
      <div className="bg-slate-800 border border-slate-700/60 rounded-2xl rounded-bl-sm px-3.5 py-2.5">
        <div className="flex gap-1 items-center h-4">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

/* ───── Single Chat Message ───── */
function ChatMessage({ msg, onSpeak, isSpeaking }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-2 px-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
        isUser ? 'bg-teal-500/20 border border-teal-500/30' : 'bg-emerald-500/20 border border-emerald-500/30'
      }`}>
        {isUser ? <User className="w-3.5 h-3.5 text-teal-400" /> : <Bot className="w-3.5 h-3.5 text-emerald-400" />}
      </div>

      <div className={`max-w-[78%] text-xs leading-relaxed ${
        isUser
          ? 'bg-teal-600/30 border border-teal-500/30 text-teal-100 rounded-2xl rounded-br-sm px-3.5 py-2.5'
          : 'bg-slate-800 border border-slate-700/60 text-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5'
      }`}>
        {isUser
          ? <p>{msg.text}</p>
          : <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }} className="chat-markdown" />
        }
        <div className={`flex items-center gap-2 mt-1.5 ${isUser ? 'justify-end' : 'justify-between'}`}>
          <span className={`text-[10px] ${isUser ? 'text-teal-400/60' : 'text-slate-500'}`}>{msg.timestamp}</span>
          {!isUser && (
            <button onClick={() => onSpeak(msg.text)} title={isSpeaking ? 'Stop speaking' : 'Listen aloud'}
              className="text-slate-500 hover:text-emerald-400 transition-colors cursor-pointer">
              {isSpeaking ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ───── Voice Listening Visualizer ───── */
function VoiceListeningOverlay({ transcript }) {
  return (
    <div className="mx-3 mb-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-2">
      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
        </span>
        <p className="text-xs font-semibold text-rose-300">Listening… speak now</p>
      </div>
      {transcript && (
        <p className="text-xs text-slate-300 italic">"{transcript}"</p>
      )}
      <p className="text-[10px] text-slate-500">Tap the mic button again to stop</p>
    </div>
  );
}

/* ═══════════ Main ChatBar Component ═══════════ */
export default function ChatBar({ analysisResult }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPermission, setShowPermission] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [profileAsked, setProfileAsked] = useState(false);
  const [pendingMessage, setPendingMessage] = useState(null);
  const [hasUnread, setHasUnread] = useState(false);

  // Voice input state (Web Speech API)
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const recognitionRef = useRef(null);

  // Voice output state (SpeechSynthesis)
  const [speakingMsgIdx, setSpeakingMsgIdx] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestedQuestions = getSuggestedQuestions(analysisResult);

  // ── Check if SpeechRecognition is available ──
  const SpeechRecognition = typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;
  const hasVoiceInput = !!SpeechRecognition;

  // ── Scroll to bottom ──
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // ── Focus input when opened ──
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setHasUnread(false);
    }
  }, [isOpen]);

  // ── Context-aware welcome when document analyzed ──
  useEffect(() => {
    if (analysisResult) {
      const docType = analysisResult.documentType || 'document';
      const welcomeMsg = {
        role: 'assistant',
        text: `✅ **${docType} Analyzed!** I now have full context of your document. Ask me anything — in English ya Roman Urdu mein.\n- "Is there any drug interaction?"\n- "Yeh dawai kab leni chahiye?"\n- "What does this lab value mean?"\n\n💡 You can also tap the **🎤 mic button** to ask by voice!`,
        timestamp: new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => {
        const alreadyWelcomed = prev.some((m) => m.text?.includes('Analyzed!'));
        return alreadyWelcomed ? prev : [...prev, welcomeMsg];
      });
      if (!isOpen) setHasUnread(true);
    }
  }, [analysisResult]);

  // ── Cleanup speech recognition on unmount ──
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch {}
      }
      window.speechSynthesis?.cancel();
    };
  }, []);

  // ═══ Voice Input (Speech-to-Text) ═══
  const startListening = useCallback(() => {
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; // handles Urdu-accented English well; for pure Urdu use 'ur-PK'
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceTranscript('');
    };

    recognition.onresult = (event) => {
      let interim = '';
      let final = '';
      for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += t;
        } else {
          interim += t;
        }
      }
      setVoiceTranscript(final || interim);
      if (final) {
        setInput(final);
      }
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      setIsListening(false);
      setVoiceTranscript('');
    };

    recognition.onend = () => {
      setIsListening(false);
      // Auto-send if we got a final transcript
      if (recognitionRef.current?._finalText) {
        const text = recognitionRef.current._finalText;
        recognitionRef.current._finalText = null;
        if (text.trim()) {
          sendMessage(text.trim());
        }
      }
    };

    // Patch to capture final text
    const origOnResult = recognition.onresult;
    recognition.onresult = (event) => {
      origOnResult(event);
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          recognition._finalText = event.results[i][0].transcript;
        }
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [SpeechRecognition]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  // ═══ Voice Output (Text-to-Speech) ═══
  const speakText = useCallback((text, msgIdx) => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    // If already speaking this message, stop
    if (speakingMsgIdx === msgIdx) {
      synth.cancel();
      setSpeakingMsgIdx(null);
      return;
    }

    synth.cancel();
    // Strip markdown formatting for speech
    const cleanText = text
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/`(.+?)`/g, '$1')
      .replace(/^[-•]\s/gm, '')
      .replace(/^\d+\.\s/gm, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    utterance.onstart = () => setSpeakingMsgIdx(msgIdx);
    utterance.onend = () => setSpeakingMsgIdx(null);
    utterance.onerror = () => setSpeakingMsgIdx(null);

    synth.speak(utterance);
  }, [speakingMsgIdx]);

  // ═══ Send Message ═══
  async function sendMessage(text) {
    if (!text.trim() || isTyping) return;

    const now = new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
    const userMsg = { role: 'user', text: text.trim(), timestamp: now };

    if (!profileAsked) {
      setShowPermission(true);
      setPendingMessage(userMsg);
      setProfileAsked(true);
      return;
    }

    await dispatchMessage(userMsg);
  }

  async function dispatchMessage(userMsg) {
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const storedKey = localStorage.getItem('medlens_gemini_api_key');
      const headers = { 'Content-Type': 'application/json' };
      if (storedKey) headers['x-gemini-api-key'] = storedKey;

      const allMessages = [...messages, userMsg].map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          messages: allMessages,
          analysisContext: buildAnalysisContext(analysisResult),
          userProfile,
          apiKey: storedKey || undefined,
        }),
      });

      const data = await res.json();
      const now = new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });

      if (!res.ok || !data.reply) {
        setMessages((prev) => [...prev, {
          role: 'assistant',
          text: `Sorry, I encountered an error: ${data.error || data.message || 'Unknown error'}. Please try again.`,
          timestamp: now,
        }]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply, timestamp: now }]);
        if (!isOpen) setHasUnread(true);
      }
    } catch {
      const now = new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [...prev, {
        role: 'assistant',
        text: 'Network error. Please check your connection and try again.',
        timestamp: now,
      }]);
    } finally {
      setIsTyping(false);
    }
  }

  function handlePermissionSubmit(profile) {
    setUserProfile(profile);
    setShowPermission(false);
    if (pendingMessage) { dispatchMessage(pendingMessage); setPendingMessage(null); }
  }

  function handlePermissionSkip() {
    setUserProfile(null);
    setShowPermission(false);
    if (pendingMessage) { dispatchMessage(pendingMessage); setPendingMessage(null); }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  }

  function handleSuggestedQuestion(q) { setInput(q); sendMessage(q); }

  function handleClearChat() {
    setMessages([]); setProfileAsked(false); setUserProfile(null);
    setShowPermission(false); setPendingMessage(null);
    window.speechSynthesis?.cancel(); setSpeakingMsgIdx(null);
  }

  const hasMessages = messages.length > 0;

  return (
    <>
      {/* ══════ Chat Panel ══════ */}
      <div className={`fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-w-[440px] transition-all duration-300 ease-out origin-bottom-right ${
        isOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
      }`}>
        <div className="flex flex-col rounded-2xl bg-[#0C1220] border border-slate-700/60 shadow-2xl shadow-black/60 overflow-hidden" style={{ height: '520px' }}>

          {/* ── Header ── */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-emerald-900/40 to-teal-900/30 border-b border-slate-700/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-white font-heading leading-tight">MedLens AI Chat</p>
                <div className="flex items-center gap-1.5">
                  <p className="text-[10px] text-emerald-400/80">Clinical Pharmacist · Pakistan</p>
                  {hasVoiceInput && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-teal-500/10 border border-teal-500/30 text-teal-400 font-medium">
                      🎤 Voice
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {hasMessages && (
                <button onClick={handleClearChat}
                  className="text-[10px] text-slate-500 hover:text-slate-300 px-2 py-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Clear chat">Clear</button>
              )}
              <button onClick={() => setIsOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-white transition-colors cursor-pointer">
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── Messages Area ── */}
          <div className="flex-1 overflow-y-auto py-3 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700">
            {/* Welcome / empty state */}
            {!hasMessages && !showPermission && (
              <div className="px-4 py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white font-heading">Clinical Q&amp;A Assistant</p>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Ask anything about medicines, prescriptions, lab reports, or drug interactions — type or use the 🎤 mic button to speak.
                  </p>
                </div>
                <div className="space-y-1.5 text-left">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold text-center">Try asking</p>
                  {suggestedQuestions.map((q, i) => (
                    <button key={i} onClick={() => handleSuggestedQuestion(q)}
                      className="w-full text-left px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 hover:border-emerald-500/40 hover:text-white hover:bg-slate-700/60 transition-all cursor-pointer">
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showPermission && <PermissionCard onSubmit={handlePermissionSubmit} onSkip={handlePermissionSkip} />}

            {messages.map((msg, i) => (
              <ChatMessage key={i} msg={msg} onSpeak={(text) => speakText(text, i)} isSpeaking={speakingMsgIdx === i} />
            ))}

            {isTyping && <TypingIndicator />}

            {/* Voice listening overlay */}
            {isListening && <VoiceListeningOverlay transcript={voiceTranscript} />}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Suggested Chips ── */}
          {hasMessages && !isTyping && !showPermission && (
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 border-t border-slate-800/60">
              {suggestedQuestions.slice(0, 3).map((q, i) => (
                <button key={i} onClick={() => handleSuggestedQuestion(q)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700/60 text-[10px] text-slate-400 hover:border-emerald-500/40 hover:text-white transition-all cursor-pointer whitespace-nowrap">
                  {q.length > 28 ? q.slice(0, 28) + '…' : q}
                </button>
              ))}
            </div>
          )}

          {/* ── Input Bar with Mic ── */}
          <div className="px-3 py-3 border-t border-slate-700/60 bg-slate-900/50 shrink-0">
            <div className="flex items-end gap-2">
              {/* Voice Input Button */}
              {hasVoiceInput && (
                <button onClick={toggleListening} disabled={isTyping || showPermission}
                  className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all cursor-pointer shrink-0 disabled:opacity-40 ${
                    isListening
                      ? 'bg-rose-600 hover:bg-rose-500 ring-2 ring-rose-400/50 animate-pulse'
                      : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                  title={isListening ? 'Stop listening' : 'Voice input (speak your question)'}>
                  {isListening ? <MicOff className="w-4 h-4 text-white" /> : <Mic className="w-4 h-4 text-slate-300" />}
                </button>
              )}

              <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
                placeholder={isListening ? 'Listening… speak now' : 'Type or tap 🎤 to ask…'}
                rows={1} disabled={isTyping || showPermission}
                className="flex-1 resize-none px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700/60 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 transition-colors leading-relaxed disabled:opacity-50 max-h-24 overflow-y-auto"
                style={{ minHeight: '38px' }}
                onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px'; }} />

              <button onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping || showPermission}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
                title="Send (Enter)">
                {isTyping ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <Send className="w-4 h-4 text-white" />}
              </button>
            </div>
            <p className="text-[9px] text-slate-600 mt-1.5 text-center">
              Enter to send · 🎤 Mic to speak · 🔊 Tap speaker on replies to listen · Not medical advice
            </p>
          </div>
        </div>
      </div>

      {/* ══════ Floating Action Button ══════ */}
      <button onClick={() => setIsOpen((v) => !v)}
        className={`fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-emerald-900/50 transition-all duration-300 cursor-pointer group ${
          isOpen ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500'
        }`}
        title={isOpen ? 'Close chat' : 'Open MedLens AI Chat'}>
        {isOpen ? <X className="w-5 h-5 text-white" /> : <MessageCircle className="w-5 h-5 text-white" />}

        {!isOpen && hasUnread && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-[#090D16] flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-900 animate-ping absolute" />
          </span>
        )}

        {!isOpen && !hasMessages && (
          <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
        )}
      </button>
    </>
  );
}
