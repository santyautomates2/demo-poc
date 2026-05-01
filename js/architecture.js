// Function to draw SVG lines between nodes
function drawArchConnections() {
  const svg = document.getElementById('arch-svg');
  if (!svg) return;
  
  // Clear existing
  svg.innerHTML = '';
  
  const nodes = {
    cep: document.getElementById('node-cep'),
    caa: document.getElementById('node-caa'),
    gateway: document.getElementById('node-gateway'),
    secops: document.getElementById('node-secops'),
    tin: document.getElementById('node-tin'),
    armor: document.getElementById('node-armor')
  };
  
  const containerRect = document.getElementById('arch-map').getBoundingClientRect();
  
  // Helper to get center of node relative to container
  function getCenter(el) {
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left - containerRect.left + (rect.width / 2),
      y: rect.top - containerRect.top + (rect.height / 2)
    };
  }

  // Draw line between two nodes
  function drawLine(id1, id2, animate = false) {
    const p1 = getCenter(nodes[id1]);
    const p2 = getCenter(nodes[id2]);
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', p1.x);
    line.setAttribute('y1', p1.y);
    line.setAttribute('x2', p2.x);
    line.setAttribute('y2', p2.y);
    line.setAttribute('class', `arch-line ${animate ? 'active' : ''}`);
    
    svg.appendChild(line);
  }

  // Connections mapping
  // Perimeter/Identity -> Gateway
  drawLine('cep', 'gateway');
  drawLine('caa', 'gateway');
  drawLine('armor', 'gateway');
  
  // Gateway -> SecOps
  drawLine('gateway', 'secops', true); // Active flow
  
  // SecOps <-> TIN Agent
  drawLine('secops', 'tin');
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial draw
  setTimeout(drawArchConnections, 500);
  
  // Redraw on window resize
  window.addEventListener('resize', drawArchConnections);
  
  // Make connection function global so router can call it
  window.drawArchConnections = drawArchConnections;
  
  // Node interaction
  const nodes = document.querySelectorAll('.arch-node');
  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
      node.classList.add('active');
    });
    node.addEventListener('mouseleave', () => {
      node.classList.remove('active');
    });
    
    // Click navigates to that section
    node.addEventListener('click', () => {
      const id = node.id.replace('node-', '');
      let targetId = id;
      
      // Map node ids to page ids
      if (id === 'gateway') targetId = 'dashboard';
      if (id === 'tin') targetId = 'tin-agent';
      if (id === 'armor') targetId = 'model-armor';
      
      // Trigger navigation
      const navItem = document.querySelector(`.nav-item[data-target="${targetId}"]`);
      if (navItem) navItem.click();
    });
  });
});
