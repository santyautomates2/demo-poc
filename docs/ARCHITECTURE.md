# CASB Colorado: Interactive Architecture & Demo Guide

This document explains the conceptual architecture modeled in the **CASB Colorado** demo application, and provides a guide on how to present the interactive scenarios to clients.

---

## 1. Core Architecture

The demo models an end-to-end Zero Trust and AI Governance architecture using Google Cloud and Workspace security products. It visualizes how these separate tools aggregate into a unified security posture.

### The 6 Layers of the Architecture
1. **The Perimeter (Chrome Enterprise Premium):** Acts as the "Agentless CASB." Instead of routing traffic through a network proxy, security policies (URL filtering, DLP) are enforced directly within the Chrome browser.
2. **AI Governance (Model Armor):** The runtime shield specifically designed for Large Language Models (LLMs). It intercepts prompts before they hit the AI and responses before they reach the user, checking for PII leaks, toxicity, and prompt injections.
3. **Orchestration (Agent Gateway):** The middleware that manages identity sessions and orchestrates automated responses (e.g., revoking a compromised session).
4. **Central Brain (Google SecOps):** The SIEM/SOAR layer where telemetry from Workspace, Chrome, and GCP converges. It correlates isolated events into an "Attack Chain."
5. **Intelligence (Gemini TIN Agent):** The AI layer sitting on top of SecOps. It acts as a Level 1 / Level 2 SOC analyst, automatically triaging alerts and suggesting remediation playbooks.
6. **Identity Layer (Context-Aware Access):** The BeyondCorp policy engine that grants or denies access based on the user's current context (device health, IP address, managed status) rather than just a password.

---

## 2. Interactive Demo Scenarios

The demo is designed to be presented in a specific flow. Here are the intended scenarios to walk your audience through:

### Scenario A: Endpoint Data Exfiltration (CEP)
**Goal:** Show how data leakage is prevented without network proxies.
1. Navigate to the **Chrome Premium** module.
2. Explain the simulated scenario: An employee is accessing a confidential CRM database from a managed browser.
3. Click **Test DLP** (or type a fake 16-digit credit card number).
4. **Talking Point:** "Notice how the browser itself catches the PCI data before it even hits the network. No heavy endpoint agents or VPNs required."

### Scenario B: AI Governance & Prompt Injection (Model Armor)
**Goal:** Show how enterprises can safely adopt AI.
1. Navigate to the **Model Armor** module.
2. Click **Test PII Leak** to simulate an employee asking the AI to summarize a record containing an SSN.
3. **Talking Point:** "Model Armor intercepts the prompt in real-time, redacting the SSN *before* it is sent to the LLM. The employee gets their summary, but the sensitive data never leaves the corporate boundary."
4. Click **Test Injection** to show active threat blocking against adversarial AI attacks.

### Scenario C: Zero Trust Login (CAA)
**Goal:** Demonstrate conditional access.
1. Navigate to the **Context-Aware Access** module.
2. Select the three different user profiles from the dropdown and click "Attempt Access".
3. **Talking Point:** "Identity is no longer enough. Even with a valid password, if Charlie attempts to log in from an unmanaged device, access is denied. If Bob logs in from a home network, he receives an MFA step-up challenge."

### Scenario D: Incident Correlation & AI Triage (SecOps & TIN Agent)
**Goal:** Show the value of the Gemini Intelligence tier.
1. Navigate to **Google SecOps** and click **Simulate Attack Chain**. Show how the disparate events from CAA and CEP are correlated.
2. Navigate to the **Gemini TIN Agent**. 
3. Type: `Analyze the recent alerts for user Bob`.
4. **Talking Point:** "Instead of a human analyst digging through logs, the TIN agent correlates the CAA failure, the successful VPN login, and the CEP data export attempt into a single cohesive narrative, and provides a 1-click remediation playbook."
