# CASB Colorado Demo

Welcome to **CASB Colorado**, a premium, interactive frontend demonstration of Google's Cloud Access Security Broker (CASB) capabilities powered by Gemini.

This application is built entirely using vanilla HTML, CSS, and JavaScript. It is designed to run locally, offline, and without the need for complex backend infrastructure, making it the perfect bulletproof tool for client presentations and sales demonstrations.

## Features

- **Standalone Operation:** No `npm install`, no servers, no databases. Just double-click and present.
- **Simulated Security Modules:** Showcases Chrome Enterprise Premium (DLP), Context-Aware Access (Zero Trust), and Model Armor (AI Governance) through interactive simulations.
- **Live AI Integration (Optional):** Features a plug-and-play input field to connect a real Gemini API key for live AI SecOps triage.
- **Premium UI:** Custom dark-mode design system with glassmorphism, micro-animations, and Google product branding.

## Getting Started

### Prerequisites
You only need a modern web browser (Google Chrome is recommended for the best experience).

### Installation (Cloning from GitHub)

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/your-org/casb-colorado.git
   cd casb-colorado
   ```

2. Open the application:
   Simply double-click the `index.html` file in your file explorer, or open it via terminal:
   
   **Mac:**
   ```bash
   open index.html
   ```
   **Windows:**
   ```cmd
   start index.html
   ```
   **Linux:**
   ```bash
   xdg-open index.html
   ```

## Usage Guide

1. **Start at the Architecture Map:** Use the interactive map to explain how the different components (Perimeter, Identity, Brain, Intelligence) connect.
2. **Navigate Modules:** Use the left sidebar to click into specific interactive modules.
3. **Trigger Events:** In modules like *Context-Aware Access* or *Chrome Premium*, click the buttons to trigger visual simulations of blocked access or DLP violations.
4. **Live AI Chat:** 
   - Navigate to the **Gemini TIN Agent** tab.
   - Paste a valid Gemini API Key (from Google AI Studio) into the input box in the top right corner.
   - Type security questions into the chat to see real, live generative AI responses tailored to a SecOps persona.
   - *Note: If no API key is provided, the chat gracefully falls back to predefined simulated responses.*

## Further Reading

For a deeper dive into the architecture shown in this demo and instructions on how to present it, please read:
👉 **[Architecture & Demo Guide](docs/ARCHITECTURE.md)**

To understand the engineering effort required to turn this frontend demo into a live GCP/Workspace production environment, please read:
👉 **[Production Roadmap](docs/PRODUCTION_ROADMAP.md)**

## License

This project is licensed under the MIT License.
