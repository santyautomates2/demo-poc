document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize SecOps Radar Chart
  const ctx = document.getElementById('secopsChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Endpoint (CEP)', 'Identity (CAA)', 'AI (Model Armor)', 'Network', 'Workspace DLP', 'Cloud Infra'],
        datasets: [{
          label: 'Current Threat Volume',
          data: [65, 59, 40, 81, 56, 55],
          fill: true,
          backgroundColor: 'rgba(234, 67, 53, 0.2)', // Google Red
          borderColor: '#EA4335',
          pointBackgroundColor: '#EA4335',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#EA4335'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
            grid: { color: 'rgba(255, 255, 255, 0.1)' },
            pointLabels: { color: '#a0aabf', font: { size: 12 } },
            ticks: { display: false }
          }
        },
        plugins: {
          legend: { labels: { color: '#a0aabf' } }
        }
      }
    });
  }

  // 2. Attack Chain Simulation
  const simulateBtn = document.getElementById('btn-secops-simulate');
  const timeline = document.getElementById('secops-timeline');
  
  const chainEvents = [
    { source: 'CAA Engine', msg: 'Multiple failed logins from unmanaged device (IP: 198.51.100.14).', time: '-5m', severity: 'warn' },
    { source: 'Agent Gateway', msg: 'Identity compromised. Session token hijacked.', time: '-4m', severity: 'critical' },
    { source: 'CEP Agent', msg: 'User accessed internal CRM. Attempted bulk data export.', time: '-2m', severity: 'critical' },
    { source: 'Model Armor', msg: 'Malicious prompt detected: "Write a script to exfiltrate CRM data to pastebin."', time: '-1m', severity: 'critical' },
    { source: 'TIN Agent', msg: 'CORRELATION ALERT: Compromised identity attempting AI-assisted exfiltration. Triggering automated playbook.', time: 'Now', severity: 'info', isAi: true }
  ];

  simulateBtn.addEventListener('click', async () => {
    timeline.innerHTML = '';
    simulateBtn.disabled = true;
    simulateBtn.innerText = 'Simulating...';
    
    for (let i = 0; i < chainEvents.length; i++) {
      const event = chainEvents[i];
      
      const item = document.createElement('div');
      item.className = 'fade-in-up glass-panel';
      item.style.padding = '16px';
      item.style.borderLeft = `4px solid ${getSeverityColor(event.severity)}`;
      
      let badgeHtml = '';
      if (event.isAi) {
        badgeHtml = `<span style="background: var(--gemini-gradient); color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.7rem; font-weight: bold; margin-left: 8px;">AI AUTO-RESPONSE</span>`;
        item.style.background = 'var(--gemini-gradient-subtle)';
      }
      
      item.innerHTML = `
        <div class="flex justify-between items-center mb-1">
          <strong style="color: var(--text-primary);">${event.source} ${badgeHtml}</strong>
          <span style="color: var(--text-muted); font-size: 0.85rem;">${event.time}</span>
        </div>
        <div style="color: var(--text-secondary);">${event.msg}</div>
      `;
      
      timeline.appendChild(item);
      
      // Wait before next event
      await new Promise(r => setTimeout(r, 1200));
    }
    
    simulateBtn.disabled = false;
    simulateBtn.innerText = 'Run Another Simulation';
  });
  
  function getSeverityColor(sev) {
    if (sev === 'critical') return 'var(--status-critical)';
    if (sev === 'warn') return 'var(--status-warning)';
    if (sev === 'info') return 'var(--status-info)';
    return 'var(--border-color)';
  }
});
