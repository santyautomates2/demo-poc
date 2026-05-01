document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('tin-input');
  const sendBtn = document.getElementById('tin-send');
  const chatMsgs = document.getElementById('tin-chat-msgs');
  
  sendBtn.addEventListener('click', processTinRequest);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processTinRequest();
  });
  
  async function processTinRequest() {
    const text = input.value.trim();
    if (!text) return;
    
    // 1. Add user message
    simulateTyping(chatMsgs, text, '👤', true);
    input.value = '';
    
    // Simulate thinking delay
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'message ai fade-in-up';
    typingIndicator.innerHTML = `
      <div class="message-avatar">✨</div>
      <div class="message-bubble" style="display: flex; align-items: center; min-height: 48px;">
        <div class="typing-indicator">
          <div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>
        </div>
      </div>
    `;
    chatMsgs.appendChild(typingIndicator);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    
    await new Promise(r => setTimeout(r, 2000));
    
    // Analyze intent and generate simulated response
    const apiKey = document.getElementById('gemini-api-key')?.value.trim();
    let responseHtml = '';
    
    if (apiKey) {
      // Use real Gemini API
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: {
              parts: { text: "You are a Gemini TIN (Triage & Investigation) Agent for Google SecOps. You analyze security alerts from Workspace, Chrome Enterprise Premium, and Model Armor. Respond with concise, professional incident reports and actionable playbooks. Format your response with basic HTML (use <strong> tags for bold, <br> for new lines, and <ul>/<li> for lists). DO NOT use markdown. Keep responses brief and highly technical." }
            },
            contents: [{ parts: [{ text: text }] }]
          })
        });
        
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        
        responseHtml = data.candidates[0].content.parts[0].text;
        
      } catch (err) {
        console.error(err);
        responseHtml = `<span class="text-critical">API Error: ${err.message}</span><br>Falling back to simulated responses...`;
        
        // Let it fall through to simulate path below if desired, or just show error.
        // We will just show the error and return.
        chatMsgs.removeChild(typingIndicator);
        await simulateTyping(chatMsgs, responseHtml, '⚠️');
        return;
      }
    } else {
      // Fallback to Simulated AI
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes('bob') || lowerText.includes('user') || lowerText.includes('alert')) {
        responseHtml = `
          <strong style="color: var(--text-primary);">Incident Report: User "Bob" (Risk Score: High)</strong>
          <p class="mt-1">I've analyzed the logs across SecOps, CEP, and Model Armor. Here is the correlation:</p>
          <ul style="margin-top: 8px; margin-left: 20px; color: var(--text-secondary);">
            <li><strong>09:12 AM:</strong> CAA blocked access from an unknown IP in Russia.</li>
            <li><strong>09:15 AM:</strong> Successful login from known IP via VPN.</li>
            <li><strong>09:20 AM:</strong> CEP detected attempt to download 5GB of CRM data.</li>
          </ul>
          <div style="margin-top: 16px; padding: 12px; background: rgba(255, 75, 75, 0.1); border-left: 3px solid var(--status-critical); border-radius: 4px;">
            <strong>AI Recommended Playbook:</strong><br>
            1. Force immediate session revocation via Agent Gateway.<br>
            2. Trigger password reset workflow.<br>
            3. Isolate Bob's corporate endpoint.
          </div>
          <p class="mt-2 text-info" style="cursor: pointer;">👉 Click here to execute this playbook automatically.</p>
        `;
      } else if (lowerText.includes('dlp') || lowerText.includes('summarize')) {
        responseHtml = `
          <strong style="color: var(--text-primary);">DLP Violation Summary (Last 24h)</strong>
          <p class="mt-1">There were <strong>42 DLP violations</strong> today. Here is the breakdown:</p>
          <div class="mt-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
            <div class="glass-panel" style="padding: 8px; text-align: center;">💳 PCI Data (18)</div>
            <div class="glass-panel" style="padding: 8px; text-align: center;">🏥 PHI Data (12)</div>
            <div class="glass-panel" style="padding: 8px; text-align: center;">💻 Source Code (8)</div>
            <div class="glass-panel" style="padding: 8px; text-align: center;">🔑 API Keys (4)</div>
          </div>
          <p class="mt-2"><strong>Root Cause Analysis:</strong> Most PCI violations occurred within the Chrome browser when users attempted to paste data into personal webmail clients. Model Armor caught all API key leaks before they were sent to external LLMs.</p>
        `;
      } else {
        responseHtml = `
          <p>I have queried the SecOps datalake. I found no immediate critical threats matching "${text}".</p>
          <p class="mt-1">However, I noticed a 15% increase in anomalous API calls from the "marketing-app" service over the last hour. Would you like me to investigate that?</p>
        `;
      }
    }
    
    // Remove typing indicator and show response
    chatMsgs.removeChild(typingIndicator);
    
    // Simulate AI typing the rich HTML response
    await simulateTyping(chatMsgs, responseHtml, '✨');
  }
});
