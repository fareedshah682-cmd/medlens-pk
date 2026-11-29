import { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageCircle, X, Send, ChevronDown, Sparkles,
  User, Bot, Loader2, ShieldCheck, SkipForward,
  Mic, MicOff, Volume2, VolumeX
} from 'lucide-react';
import { buildAnalysisContext, renderMarkdown, getSuggestedQuestions } from '../utils/chatUtils';

const CONDITIONS = ['Diabetes', 'Hypertension', 'Kidney Disease', 'Pregnancy', 'Liver Disease', 'Heart Disease', 'Asthma'];

function PermissionCard({ onSubmit, onSkip }) {
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [conditions, setConditions] = useState([]);

  function toggleCondition(c) {
    setConditions((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);
  }

  return (
    <div className="mx-3 mb-3 p-3.5 rounded-xl bg-blue-50/80 border border-blue-200 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
          <p className="text-xs font-semibold text-slate-900">Better answers with your profile</p>
        </div>
        <button onClick={onSkip} className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer">
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-[11px] text-slate-600 leading-relaxed">
        Optional — your info stays in browser memory only, never stored or sent anywhere except the AI for this session.
      </p>

      <div className="flex gap-2">
        <div className="flex-1">
          <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Age</label>
          <input type="number" placeholder="e.g. 35" value={age} onChange={(e) => setAge(e.target.value)} min="1" max="120"
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors" />
        </div>
        <div className="flex-1">
          <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Weight (kg)</label>
          <input type="number" placeholder="e.g. 70" value={weight} onChange={(e) => setWeight(e.target.value)} min="1" max="300"
            className="w-full mt-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors" />
        </div>
      </div>

      <div>
        <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Known Conditions</label>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {CONDITIONS.map((c) => (
            <button key={c} onClick={() => toggleCondition(c)}
              className={`px-2 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                conditions.includes(c) ? 'bg-pink-100 border-pink-400 text-pink-800' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button onClick={() => onSubmit({ age: age ? parseInt(age) : null, weight: weight ? parseFloat(weight) : null, conditions })}
          className="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors cursor-pointer">
          Save &amp; Continue
        </button>
        <button onClick={onSkip}
          className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold transition-colors cursor-pointer">
          Skip
        </button>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 px-3">
      <div className="w-7 h-7 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0">
        <Bot className="w-3.5 h-3.5 text-blue-600" />
      </div>
      <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5">
        <div className="flex gap-1 items-center h-4">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ msg, onSpeak, isSpeaking }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-2 px-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
        isUser ? 'bg-pink-100 border border-pink-200' : 'bg-blue-100 border border-blue-200'
      }`}>
        {isUser ? <User className="w-3.5 h-3.5 text-pink-600" /> : <Bot className="w-3.5 h-3.5 text-blue-600" />}
      </div>

      <div className={`max-w-[78%] text-xs leading-relaxed ${
        isUser
          ? 'bg-slate-900 text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 shadow-xs'
          : 'bg-slate-100 border border-slate-200/80 text-slate-800 rounded-2xl rounded-bl-sm px-3.5 py-2.5'
      }`}>
        {isUser
          ? <p>{msg.text}</p>
          : <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }} className="chat-markdown" />
        }
        <div className={`flex items-center gap-2 mt-1.5 ${isUser ? 'justify-end' : 'justify-between'}`}>
          <span className={`text-[10px] ${isUser ? 'text-slate-400' : 'text-slate-500'}`}>{msg.timestamp}</span>
          {!isUser && (
            <button onClick={() => onSpeak(msg.text)} title={isSpeaking ? 'Stop speaking' : 'Listen aloud'}
              className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer">
              {isSpeaking ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function VoiceListeningOverlay({ transcript }) {
  return (
    <div className="mx-3 mb-2 p-3 rounded-xl bg-pink-50 border border-pink-300 space-y-2">
      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500" />
        </span>
        <p className="text-xs font-semibold text-pink-700">Listening… speak now</p>
      </div>
      {transcript && <p className="text-xs text-slate-700 italic">"{transcript}"</p>}
      <p className="text-[10px] text-slate-500">Tap the mic button again to stop</p>
    </div>
  );
}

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

  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const recognitionRef = useRef(null);
  const [speakingMsgIdx, setSpeakingMsgIdx] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const suggestedQuestions = getSuggestedQuestions(analysisResult);

  const SpeechRecognition = typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;
  const hasVoiceInput = !!SpeechRecognition;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setHasUnread(false);
    }
  }, [isOpen]);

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

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch {}
      }
      window.speechSynthesis?.cancel();
    };
  }, []);

  const startListening = useCallback(() => {
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => { setIsListening(true); setVoiceTranscript(''); };
    recognition.onresult = (event) => {
      let interim = '';
      let final = '';
      for (let i = 0; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) { final += t; recognition._finalText = t; }
        else interim += t;
      }
      setVoiceTranscript(final || interim);
      if (final) setInput(final);
    };
    recognition.onerror = () => { setIsListening(false); setVoiceTranscript(''); };
    recognition.onend = () => {
      setIsListening(false);
      if (recognitionRef.current?._finalText) {
        const text = recognitionRef.current._finalText;
        recognitionRef.current._finalText = null;
        if (text.trim()) sendMessage(text.trim());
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
    if (isListening) stopListening();
    else startListening();
  }, [isListening, startListening, stopListening]);

  const speakText = useCallback((text, msgIdx) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    if (speakingMsgIdx === msgIdx) { synth.cancel(); setSpeakingMsgIdx(null); return; }

    synth.cancel();
    const cleanText = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/`(.+?)`/g, '$1').replace(/^[-•]\s/gm, '').replace(/^\d+\.\s/gm, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';
    utterance.onstart = () => setSpeakingMsgIdx(msgIdx);
    utterance.onend = () => setSpeakingMsgIdx(null);
    utterance.onerror = () => setSpeakingMsgIdx(null);
    synth.speak(utterance);
  }, [speakingMsgIdx]);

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
        setMessages((prev) => [...prev, { role: 'assistant', text: `Sorry, I encountered an error: ${data.error || data.message || 'Unknown error'}. Please try again.`, timestamp: now }]);
      } else {
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply, timestamp: now }]);
        if (!isOpen) setHasUnread(true);
      }
    } catch {
      const now = new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Network error. Please check your connection and try again.', timestamp: now }]);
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
        <div className="flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/15 overflow-hidden" style={{ height: '520px' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center shadow-xs">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white font-heading leading-tight">MedLens AI Chat</p>
                <div className="flex items-center gap-1.5">
                  <p className="text-[10px] text-blue-200">Clinical Pharmacist · Pakistan</p>
                  {hasVoiceInput && (
                    <span className="px-1.5 py-0.5 rounded text-[9px] bg-pink-500/20 border border-pink-400/30 text-pink-200 font-medium">
                      🎤 Voice
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {hasMessages && (
                <button onClick={handleClearChat}
                  className="text-[10px] text-slate-300 hover:text-white px-2 py-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                  title="Clear chat">Clear</button>
              )}
              <button onClick={() => setIsOpen(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer">
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto py-3 space-y-3 bg-white">
            {!hasMessages && !showPermission && (
              <div className="px-4 py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-pink-50 border border-blue-200 flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 font-heading">Clinical Q&amp;A Assistant</p>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Ask anything about medicines, prescriptions, lab reports, or drug interactions — type or tap 🎤 to speak.
                  </p>
                </div>
                <div className="space-y-1.5 text-left">
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold text-center">Try asking</p>
                  {suggestedQuestions.map((q, i) => (
                    <button key={i} onClick={() => handleSuggestedQuestion(q)}
                      className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50/50 transition-all cursor-pointer font-medium">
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
            {isListening && <VoiceListeningOverlay transcript={voiceTranscript} />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Chips */}
          {hasMessages && !isTyping && !showPermission && (
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 border-t border-slate-100 bg-slate-50/50">
              {suggestedQuestions.slice(0, 3).map((q, i) => (
                <button key={i} onClick={() => handleSuggestedQuestion(q)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] text-slate-600 hover:border-blue-400 hover:text-blue-700 transition-all cursor-pointer whitespace-nowrap font-medium">
                  {q.length > 28 ? q.slice(0, 28) + '…' : q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <div className="px-3 py-3 border-t border-slate-200 bg-slate-50 shrink-0">
            <div className="flex items-end gap-2">
              {hasVoiceInput && (
                <button onClick={toggleListening} disabled={isTyping || showPermission}
                  className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all cursor-pointer shrink-0 disabled:opacity-40 ${
                    isListening
                      ? 'bg-pink-600 hover:bg-pink-500 ring-2 ring-pink-300 animate-pulse text-white'
                      : 'bg-white border border-slate-300 hover:border-pink-400 text-slate-600 hover:text-pink-600'
                  }`}
                  title={isListening ? 'Stop listening' : 'Voice input (speak your question)'}>
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              )}

              <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
                placeholder={isListening ? 'Listening… speak now' : 'Type or tap 🎤 to ask…'}
                rows={1} disabled={isTyping || showPermission}
                className="flex-1 resize-none px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors leading-relaxed disabled:opacity-50 max-h-24 overflow-y-auto"
                style={{ minHeight: '38px' }}
                onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px'; }} />

              <button onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping || showPermission}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 text-white"
                title="Send (Enter)">
                {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[9px] text-slate-400 mt-1.5 text-center">
              Enter to send · 🎤 Mic to speak · 🔊 Tap speaker on replies to listen · Not medical advice
            </p>
          </div>
        </div>
      </div>

      {/* ══════ Floating Action Button ══════ */}
      <button onClick={() => setIsOpen((v) => !v)}
        className={`fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 cursor-pointer group ${
          isOpen
            ? 'bg-slate-900 hover:bg-slate-800 text-white'
            : 'bg-gradient-to-br from-blue-600 via-indigo-600 to-pink-500 hover:scale-105 text-white shadow-blue-600/30'
        }`}
        title={isOpen ? 'Close chat' : 'Open MedLens AI Chat'}>
        {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}

        {!isOpen && hasUnread && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-500 border-2 border-white flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping absolute" />
          </span>
        )}

        {!isOpen && !hasMessages && (
          <span className="absolute inset-0 rounded-full bg-blue-500/25 animate-ping" />
        )}
      </button>
    </>
  );
}
