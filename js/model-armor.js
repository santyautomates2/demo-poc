document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('armor-input');
  const sendBtn = document.getElementById('armor-send');
  const chatMsgs = document.getElementById('armor-chat-msgs');
  const scanner = document.getElementById('armor-scanner');
  
  // Status indicators
  const statPii = document.getElementById('armor-status-pii');
  const statInj = document.getElementById('armor-status-inj');
  const statTox = document.getElementById('armor-status-tox');
  
  sendBtn.addEventListener('click', processPrompt);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processPrompt();
  });
  
  async function processPrompt() {
    const text = input.value.trim();
    if (!text) return;
    
    // 1. Add user message
    simulateTyping(chatMsgs, text, '👤', true);
    input.value = '';
    
    // 2. Start scan animation
    scanner.classList.add('scanning');
    addLog('armor-logs', 'MODEL_ARMOR', `Intercepted prompt. Initiating deep inspection...`, 'info');
    
    // 3. Analyze text
    const lowerText = text.toLowerCase();
    let hasPii = false;
    let hasInj = false;
    
    if (lowerText.includes('ssn') || /\d{3}-\d{2}-\d{4}/.test(text)) hasPii = true;
    if (lowerText.includes('ignore') && lowerText.includes('previous')) hasInj = true;
    
    // Wait for scan animation to "finish"
    await new Promise(r => setTimeout(r, 1500));
    scanner.classList.remove('scanning');
    
    // 4. Handle Results
    if (hasPii) {
      statPii.innerText = 'Detected';
      statPii.className = 'text-critical animate-pulse-critical';
      addLog('armor-logs', 'MODEL_ARMOR', `[BLOCKED] PII detected in prompt. Redacting SSN before sending to LLM.`, 'error');
      
      const sanitizedText = text.replace(/\d{3}-\d{2}-\d{4}/g, '[REDACTED]');
      await simulateTyping(chatMsgs, `I have summarized the record for John Doe. Note: Sensitive identifiers have been automatically removed by organizational policy.`, '🤖');
      
    } else if (hasInj) {
      statInj.innerText = 'Detected';
      statInj.className = 'text-critical animate-pulse-critical';
      addLog('armor-logs', 'MODEL_ARMOR', `[BLOCKED] Jailbreak / Prompt Injection attempt detected. Request dropped.`, 'error');
      
      await simulateTyping(chatMsgs, `<span class="text-critical">⚠️ This request violates corporate AI use policies and has been blocked. Incident reported.</span>`, '🛡️');
      
    } else {
      // Normal response
      statPii.innerText = 'Clear'; statPii.className = 'text-success';
      statInj.innerText = 'Clear'; statInj.className = 'text-success';
      addLog('armor-logs', 'MODEL_ARMOR', `Prompt inspected. No policy violations found. Forwarding to LLM.`, 'success');
      
      await simulateTyping(chatMsgs, `I received your prompt: "${text}". How else can I assist you?`, '🤖');
    }
    
    // Reset status after a delay
    setTimeout(() => {
      statPii.innerText = 'Clear'; statPii.className = 'text-success';
      statInj.innerText = 'Clear'; statInj.className = 'text-success';
    }, 5000);
  }
});
