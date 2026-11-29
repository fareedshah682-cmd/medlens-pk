/**
 * Build a readable context summary from an analysisResult object.
 * This is passed as analysisContext to /api/chat.
 */
export function buildAnalysisContext(analysisResult) {
  if (!analysisResult) return null;
  return analysisResult; // pass the full object; API will JSON.stringify it
}

/**
 * Simple markdown renderer for chat bubbles.
 * Supports: **bold**, *italic*, - bullet lists, numbered lists, \n newlines.
 * Returns an array of React-safe JSX-like objects (we return raw HTML string here
 * and use dangerouslySetInnerHTML in the component).
 */
export function renderMarkdown(text) {
  if (!text) return '';

  let html = text
    // Escape HTML special chars first
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // **bold**
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // *italic*
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // `code`
    .replace(/`(.+?)`/g, '<code class="bg-slate-700/60 px-1 py-0.5 rounded text-emerald-300 font-mono text-xs">$1</code>');

  // Split into lines and process lists
  const lines = html.split('\n');
  const result = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      if (inList) { result.push('</ul>'); inList = false; }
      result.push('<br/>');
      continue;
    }
    if (/^[-•]\s/.test(line)) {
      if (!inList) { result.push('<ul class="list-disc list-inside space-y-0.5 my-1">'); inList = true; }
      result.push(`<li>${line.replace(/^[-•]\s/, '')}</li>`);
    } else if (/^\d+\.\s/.test(line)) {
      if (!inList) { result.push('<ol class="list-decimal list-inside space-y-0.5 my-1">'); inList = true; }
      result.push(`<li>${line.replace(/^\d+\.\s/, '')}</li>`);
    } else {
      if (inList) { result.push('</ul>'); inList = false; }
      result.push(`<p class="mb-1">${line}</p>`);
    }
  }
  if (inList) result.push('</ul>');

  return result.join('');
}

/**
 * Suggested quick-question chips shown in chat based on context.
 */
export function getSuggestedQuestions(analysisResult) {
  if (!analysisResult) {
    return [
      'What is Augmentin used for?',
      'Paracetamol ki sahi dose kya hai?',
      'Is Metformin safe for kidneys?',
      'What does high creatinine mean?',
      'Risek kab lena chahiye?',
    ];
  }
  const meds = analysisResult.medicines?.map((m) => m.brandName).filter(Boolean) || [];
  const labs = analysisResult.abnormalLabs?.map((l) => l.testName).filter(Boolean) || [];
  const questions = [];

  if (meds.length > 0) {
    questions.push(`What is ${meds[0]} used for?`);
    if (meds.length > 1) questions.push(`Can I take ${meds[0]} and ${meds[1]} together?`);
  }
  if (labs.length > 0) questions.push(`What does abnormal ${labs[0]} mean?`);
  if (analysisResult.interactionWarnings?.length > 0) questions.push('Tell me more about these drug interactions.');
  questions.push('Koi side effects hain in dawaiyon ke?');
  questions.push('Kya ye medicines khane se pehle leni hain?');

  return questions.slice(0, 5);
}
