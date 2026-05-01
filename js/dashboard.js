document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Chart
  const ctx = document.getElementById('threatChart');
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
        datasets: [
          {
            label: 'Malware Blocked',
            data: [12, 19, 15, 25, 22, 30, 45],
            borderColor: '#4285F4',
            backgroundColor: 'rgba(66, 133, 244, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'DLP Violations',
            data: [2, 5, 3, 8, 4, 12, 15],
            borderColor: '#ffb84d',
            backgroundColor: 'rgba(255, 184, 77, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#a0aabf' }
          }
        },
        scales: {
          y: {
            grid: { color: '#2d313a' },
            ticks: { color: '#a0aabf' }
          },
          x: {
            grid: { color: '#2d313a' },
            ticks: { color: '#a0aabf' }
          }
        }
      }
    });
  }

  // 2. Simulate Live Event Feed
  const feedEvents = [
    { source: 'CEP_AGENT', msg: 'Blocked access to known phishing domain (mail-update-urgent.com)', level: 'warn' },
    { source: 'CAA_ENGINE', msg: 'Step-up authentication requested for user: jsmith', level: 'info' },
    { source: 'MODEL_ARMOR', msg: 'Prevented prompt injection attempt from marketing-app-svc', level: 'error' },
    { source: 'WORKSPACE_DLP', msg: 'Blocked sharing of Document "Q3_Financials_Draft" to external domain', level: 'warn' },
    { source: 'TIN_AGENT', msg: 'Auto-resolved low severity alert #4402 (Failed login, known VPN)', level: 'info' }
  ];

  let feedIndex = 0;
  
  // Initial population
  addLog('live-feed', 'SYSTEM', 'SOC Dashboard initialized. Listening for events...', 'info');
  
  // Simulate incoming events
  setInterval(() => {
    // Only add if we are on the dashboard page
    if (document.getElementById('dashboard').classList.contains('active')) {
      const event = feedEvents[feedIndex % feedEvents.length];
      
      // Update stats randomly
      if (event.level === 'warn' || event.level === 'error') {
        const threatStat = document.getElementById('stat-threats');
        if (threatStat) {
          const current = parseInt(threatStat.innerText.replace(/,/g, ''));
          threatStat.innerText = (current + 1).toLocaleString();
        }
      }
      
      addLog('live-feed', event.source, event.msg, event.level);
      feedIndex++;
    }
  }, 4500);
});
