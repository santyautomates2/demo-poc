// Global utility for logging to terminal UIs
function addLog(terminalId, source, message, level = 'info') {
  const terminal = document.getElementById(terminalId);
  if (!terminal) return;
  
  const now = new Date();
  const timeString = `[${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}]`;
  
  const entry = document.createElement('div');
  entry.className = 'log-entry fade-in-up';
  
  entry.innerHTML = `
    <span class="log-time">${timeString}</span>
    <span class="log-source">${source}</span>
    <span class="log-message log-level ${level}">${message}</span>
  `;
  
  terminal.appendChild(entry);
  terminal.scrollTop = terminal.scrollHeight;
}

// Global utility for AI typing effect
async function simulateTyping(container, text, avatar = '✨', isUser = false) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isUser ? 'user' : 'ai'} fade-in-up`;
  
  const contentHtml = isUser ? text : `<span class="cursor-blink"></span>`;
  
  msgDiv.innerHTML = `
    <div class="message-avatar">${avatar}</div>
    <div class="message-bubble">${contentHtml}</div>
  `;
  
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
  
  if (!isUser) {
    const bubble = msgDiv.querySelector('.message-bubble');
    let currentText = '';
    
    // Typing simulation
    for (let i = 0; i < text.length; i++) {
      await new Promise(r => setTimeout(r, Math.random() * 30 + 10)); // Variable typing speed
      currentText += text[i];
      bubble.innerHTML = currentText + '<span class="cursor-blink"></span>';
      
      // Auto-scroll while typing
      if (i % 10 === 0) container.scrollTop = container.scrollHeight;
    }
    
    // Finalize
    bubble.innerHTML = text; // Parse markdown/html if needed later
  }
}

// Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const pages = document.querySelectorAll('.page');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active from all nav items and pages
      navItems.forEach(n => n.classList.remove('active'));
      pages.forEach(p => p.classList.remove('active'));
      
      // Add active to clicked nav item
      item.classList.add('active');
      
      // Show corresponding page
      const targetId = item.getAttribute('data-target');
      const targetPage = document.getElementById(targetId);
      if (targetPage) {
        targetPage.classList.add('active');
        
        // Trigger specific animations or redraws if needed
        if (targetId === 'architecture') {
          if (window.drawArchConnections) window.drawArchConnections();
        }
      }
    });
  });
});
