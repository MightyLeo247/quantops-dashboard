# QuantOps | Statistical Analytics Dashboard

**Live Demo:** [Click here to view the live dashboard](https://mightyleo247.github.io/quantops-dashboard/)

## Overview
QuantOps is a front-end Single Page Application (SPA) designed to simulate real-time data processing, statistical variance tracking, and anomaly detection. Built without heavy frameworks, it bridges the gap between raw quantitative mathematics and an interactive, highly responsive user interface tailored for enterprise metrics.

## Technical Stack
* **Architecture:** HTML5, CSS3 Grid/Flexbox
* **Logic:** Vanilla JavaScript (ES6+)
* **Data Visualization:** Chart.js (via CDN)
* **UI/UX:** Custom CSS variable system featuring a strict dark-mode quantitative aesthetic.

## Core Engineering Features

### 1. Statistical Processing Engine
Engineered a JavaScript algorithm that generates simulated transaction datasets. It dynamically calculates the population Mean (μ) and Standard Deviation (σ) natively using JS array methods (`reduce`, `Math.pow`, `Math.sqrt`) to establish a baseline for operational variance.

### 2. Z-Score Anomaly Detection
Implemented mathematical thresholding to identify operational outliers. The script maps through the dataset, calculating the Z-Score for every data point. If a value deviates by more than 2.5 standard deviations from the mean (`Math.abs(zScore) > 2.5`), the engine automatically flags it as an anomaly, updates the DOM counter, and overrides the Chart.js rendering colors (alert orange) to notify the user.

### 3. SPA State Management & Hardware Acceleration
Developed a seamless navigation architecture mimicking modern frameworks. Interacting with the sidebar intercepts default browser behavior, updates active UI states, recalculates a fresh dataset, and triggers Chart.js canvas animations (`chart.update()`) entirely asynchronously—without a single page reload.

### 4. Scalable UI Architecture
Utilized CSS Grid to construct a fixed sidebar layout with an independently scrolling main content area. The styling relies entirely on a custom `:root` variable system, ensuring absolute color consistency across the dashboard's data cards and HTML canvas elements.

## How to Run Locally
1. Clone the repository:
`git clone https://github.com/MightyLeo247/quantops-dashboard.git`
2. Open the directory: `cd quantops-dashboard`
3. Launch `index.html` in your browser. (Note: A local server like VS Code Live Server is recommended for optimal rendering of external CDN scripts).
