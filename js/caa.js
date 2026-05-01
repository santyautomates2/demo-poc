document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('btn-caa-login');
  const userSelect = document.getElementById('caa-user-select');
  const resultBox = document.getElementById('caa-result-box');
  const resultIcon = document.getElementById('caa-result-icon');
  const resultTitle = document.getElementById('caa-result-title');
  const resultDesc = document.getElementById('caa-result-desc');
  
  loginBtn.addEventListener('click', () => {
    const context = userSelect.value;
    
    // Reset state
    resultBox.style.borderColor = 'var(--border-color)';
    resultIcon.innerText = '⏳';
    resultTitle.innerText = 'Evaluating Context...';
    resultTitle.style.color = 'var(--text-primary)';
    resultDesc.innerText = 'Checking device posture, identity, and location...';
    
    addLog('caa-logs', 'CAA_EVALUATOR', `Evaluating access request for selected identity context...`, 'info');
    
    // Simulate network delay
    setTimeout(() => {
      if (context === 'good') {
        resultIcon.innerText = '✅';
        resultTitle.innerText = 'Access Granted';
        resultTitle.style.color = 'var(--status-success)';
        resultBox.style.borderColor = 'var(--status-success)';
        resultDesc.innerText = 'Device: Corp Mac | Location: US-HQ. All conditions met.';
        
        addLog('caa-logs', 'CAA_DECISION', `ALLOW: Context meets "HQ Access" policy requirements.`, 'success');
        
      } else if (context === 'stepup') {
        resultIcon.innerText = '📱';
        resultTitle.innerText = 'Step-up Auth Required';
        resultTitle.style.color = 'var(--status-warning)';
        resultBox.style.borderColor = 'var(--status-warning)';
        resultDesc.innerText = 'Device: Corp Windows | Location: Unknown. Triggering MFA challenge...';
        
        addLog('caa-logs', 'CAA_DECISION', `REQUIRE_MFA: Remote access policy triggered. Sending push notification.`, 'warn');
        
      } else {
        resultIcon.innerText = '⛔';
        resultTitle.innerText = 'Access Blocked';
        resultTitle.style.color = 'var(--status-critical)';
        resultBox.style.borderColor = 'var(--status-critical)';
        resultDesc.innerText = 'Device: Unmanaged | Location: High Risk. Zero Trust policy enforced.';
        
        resultBox.classList.add('shake');
        setTimeout(() => resultBox.classList.remove('shake'), 500);
        
        addLog('caa-logs', 'CAA_DECISION', `DENY: "Unmanaged Device" policy violation.`, 'error');
        
        // Orchestrate cross-product alert
        setTimeout(() => {
          addLog('caa-logs', 'AGENT_GATEWAY', `Forwarding high-risk denial event to SecOps for correlation.`, 'warn');
        }, 800);
      }
    }, 1200);
  });
});
