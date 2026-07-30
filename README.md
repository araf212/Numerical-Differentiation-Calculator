# Numerical Differentiation Calculator
> **Newton Forward and Newton Backward Difference Methods**
> *Academic Grade Numerical Analysis Application & Presentation Suite*

![Numerical Differentiation Application Banner](https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&auto=format&fit=crop&q=80)

---

## 📌 Executive Summary

**NumDiffPro** is an interactive, zero-hardcoded computational laboratory built for university Numerical Analysis presentations and coursework. It implements **Newton's Forward Difference** and **Newton's Backward Difference** numerical differentiation algorithms for arbitrary equidistant data points.

The application computes both 1st derivatives $f'(x)$ (e.g. velocity, rate of change) and 2nd derivatives $f''(x)$ (e.g. acceleration, curvature) with step-by-step trace generation, active difference table highlighting, and interactive Chart.js tangent line plots.

---

## ✨ Key Features

- **Zero Hardcoded Values**: Fully dynamic input for $N$ arbitrary tabulated points $(x_i, y_i)$.
- **Newton Forward & Backward Methods**: Automatically computes order-$N$ forward difference matrix $\Delta^k y_i$ or backward difference matrix $\nabla^k y_i$.
- **Active Difference Matrix Highlighting**: Visualizes the exact diagonal entries passed into the differentiated Newton polynomial.
- **Step-by-Step Algorithmic Trace**: Breaks down step size $h$, parameter $u = \frac{x-x_0}{h}$ or $v = \frac{x-x_n}{h}$, factorials, and term substitution.
- **Interactive Chart.js Visualization**: Plots tabulated points, fitted polynomial curve $P(x)$, target point $(x, y)$, and tangent derivative slope.
- **Input Validation & Safety**: Guards against non-uniform interval spacing, duplicate X values, un-ordered data, and extrapolation risks.
- **Pre-validated Sample Datasets**: Includes Physics (velocity, acceleration), Engineering (heat conduction), Demographics (population growth), and Mathematics (trigonometric sine).
- **Report Export**: Download results as CSV, copy plain-text summary report to clipboard, or print/export as clean PDF.
- **Dark & Light Mode**: Glassmorphism UI styled for presentation screens and projector displays.

---

## 📐 Mathematical Formulation

### 1. Newton Forward Difference Method
Let $u = \frac{x - x_0}{h}$ where $h = x_{i+1} - x_i$.

$$\text{First Derivative: } f'(x) = \frac{1}{h} \left[ \Delta y_0 + \frac{2u-1}{2}\Delta^2 y_0 + \frac{3u^2-6u+2}{6}\Delta^3 y_0 + \dots \right]$$

$$\text{Second Derivative: } f''(x) = \frac{1}{h^2} \left[ \Delta^2 y_0 + (u-1)\Delta^3 y_0 + \frac{6u^2-18u+11}{12}\Delta^4 y_0 + \dots \right]$$

### 2. Newton Backward Difference Method
Let $v = \frac{x - x_n}{h}$ where $h = x_{i+1} - x_i$.

$$\text{First Derivative: } f'(x) = \frac{1}{h} \left[ \nabla y_n + \frac{2v+1}{2}\nabla^2 y_n + \frac{3v^2+6v+2}{6}\nabla^3 y_n + \dots \right]$$

$$\text{Second Derivative: } f''(x) = \frac{1}{h^2} \left[ \nabla^2 y_n + (v+1)\nabla^3 y_n + \frac{6v^2+18v+11}{12}\nabla^4 y_n + \dots \right]$$

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Graphics & Visualization**: Chart.js, react-chartjs-2
- **Mathematical LaTeX Rendering**: KaTeX
- **Iconography**: Lucide React
- **Build Tooling**: Vite, esbuild

---

## 🚀 Local Installation & Setup

1. **Clone Repository**:
   ```bash
   git clone https://github.com/your-username/numerical-differentiation-calculator.git
   cd numerical-differentiation-calculator
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Local Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 🎓 University Presentation Guide

When presenting this project to your professor or classmates:

1. **Theory Section**: Navigate to the `Theory` tab to explain the fundamental difference between analytical differentiation and numerical approximations.
2. **Preset Demo**: Load the **Trigonometric Sine Curve** sample ($y = \sin(x)$ at $x = 0.05$) to demonstrate near-exact match with analytical $\cos(0.05) \approx 0.99875$.
3. **Difference Table**: Point out how highlighted diagonal matrix cells represent $\Delta y_0, \Delta^2 y_0 \dots$ or $\nabla y_n, \nabla^2 y_n \dots$.
4. **Step Simulation**: Walk through Step 1 to Step 5 to show every term-by-term calculation.
5. **Graph Tangent**: Show how the red dashed line visualizes instantaneous slope on the curve $P(x)$.

---

## 📄 License

Academic / MIT License - Free for university presentation and research use.
