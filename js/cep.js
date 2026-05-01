document.addEventListener('DOMContentLoaded', () => {
  const dlpBtn = document.getElementById('btn-cep-dlp');
  const malwareBtn = document.getElementById('btn-cep-malware');
  const dlpInput = document.getElementById('cep-dlp-input');
  const overlay = document.getElementById('cep-alert-overlay');
  const overlayMsg = document.getElementById('cep-alert-msg');
  const urlBar = document.getElementById('cep-browser-url');
  
  // Credit card regex for simple detection
  const ccRegex = /\b(?:\d[ -]*?){13,16}\b/;
  
  // Real-time DLP check on typing
  dlpInput.addEventListener('input', (e) => {
    const val = e.target.value;
    
    // Simulate detecting a credit card number
    if (val.replace(/\s|-/g, '').length >= 15 && ccRegex.test(val)) {
      triggerBlock('DLP Violation: Credit Card Number detected. Data Exfiltration prevented.');
      addLog('cep-logs', 'CEP_DLP', 'Blocked attempt to input sensitive data (PCI) into non-corporate web form.', 'error');
    }
  });
  
  // Test buttons
  dlpBtn.addEventListener('click', () => {
    dlpInput.value = "Customer CC: 4111 1111 1111 1111";
    triggerBlock('DLP Violation: Credit Card Number detected. Data Exfiltration prevented.');
    addLog('cep-logs', 'CEP_DLP', 'Blocked attempt to paste sensitive data (PCI) via clipboard.', 'error');
  });
  
  malwareBtn.addEventListener('click', () => {
    urlBar.innerHTML = '<span style="color: #d32f2f">⚠️ https://malicious-login-update.com</span>';
    triggerBlock('Threat Protection: Access to known phishing domain blocked.', true);
    addLog('cep-logs', 'CEP_URL_FILTER', 'Navigated to known malicious domain. Connection terminated.', 'error');
  });
  
  function triggerBlock(msg, isMalware = false) {
    overlayMsg.innerText = msg;
    overlay.style.display = 'block';
    overlay.classList.remove('shield-block-anim');
    void overlay.offsetWidth; // trigger reflow
    overlay.classList.add('shield-block-anim');
    
    if (isMalware) {
      document.querySelector('.browser-mockup').classList.add('shake');
      setTimeout(() => document.querySelector('.browser-mockup').classList.remove('shake'), 500);
    }
    
    // Auto reset after 4 seconds
    setTimeout(() => {
      overlay.style.display = 'none';
      if (!isMalware) {
        dlpInput.value = '';
      } else {
        urlBar.innerHTML = 'https://internal.corp.com/customer-data';
      }
    }, 4000);
  }
});
