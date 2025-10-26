# Crypto Exchange Trade Copier (Chrome Extension)

> **Status:** This public repository contains **V1.0 (Proof of Concept)**. The advanced, commercial version of this tool is currently in active production use by multiple financial firms.

---

## 1. About This Repository (Version 1.0)

The code in this public repository demonstrates the core front-end functionality of the tool. This version was built as the initial proof-of-concept.

### V1.0 Features:
* **Reads Active Positions:** Scans the exchange's trading dashboard for active positions.
* **Position Type Identification:** Intelligently differentiates between **Spot** and **Futures** trades.
* **JSON Formatting:** Bundles all relevant data (entry price, size, SL/TP, type) into a clean JSON object.
* **Console Output:** Prints the structured JSON data to the browser's developer console for debugging.

### Technologies (V1.0):
* JavaScript (ES6+)
* Chrome Extension API (Manifest V3)

---

## 2. Commercial Deployment (Advanced Private Version)

I further developed this concept into a full-stack, enterprise-grade solution. This advanced, private version sends the trade data to a secure backend, which then bridges with the MetaTrader platform.

### Full Version Features:
* **Secure API:** The extension (V2) sends the JSON payload to a secure REST API (built with PHP/Node.js).
* **MetaTrader Bridge:** The backend server processes the trade data and communicates with a custom **MQL4/MQL5 Expert Advisor (EA)**.
* **Automated Trade Replication:** The EA automatically opens, manages, and closes the corresponding trades in a MetaTrader account, effectively copying the exchange trades to MT4/MT5.

---

## 3. Client & Portfolio Showcase

I am proud to state that the advanced version of this tool is a core component of the trading infrastructure for the following firms.

**Additionally, as a demonstration of my full-stack capabilities, I also designed and developed the official corporate websites for both clients.**

### 1. Rima Novin
* **Website:** [`https://rimanovin.com/`](https://rimanovin.com/)
* **Role:** Deployed the trade copier system and developed their official WordPress website.

### 2. Azhman Sarmayeh Capital
* **Website:** [`https://www.azhmaninv.com/`](https://www.azhmaninv.com/)
* **Role:** Deployed the trade copier system and developed their official WordPress website.
* **Proof:** You can find my GitHub profile linked directly in the footer of the Azhman Sarmayeh website (developed by [Create by Armin Akrami]).

### Technologies Used in Full Stack (Clients):
* All V1.0 technologies **plus:**
* **Backend:** PHP / Node.js
* **API:** REST API
* **Trading Platform:** MQL4 & MQL5
* **Websites:** WordPress (Theme & Plugin Development)
* **Database:** MySQL
