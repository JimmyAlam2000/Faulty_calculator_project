# Faulty Calculator

A JavaScript-based calculator that performs correct operations most of the time, but **10% of the time it intentionally gives a wrong result** by switching the operation.

---

## Features
- Takes two numbers and an operator (`+`, `-`, `*`, `/`).
- **90% of the time** → performs the correct operation.
- **10% of the time** → performs the wrong operation as follows:
    - `+` → `-`
    - `-` → `/`
    - `*` → `+`
    - `/` → `**` (power)

---

## Project Structure

📁 faulty-calculator
┣ 📄 index.html # Calculator UI
┣ 📄 style.css # Styling
┗ 📄 index.js # Calculator logic


---

## How to Run
1. Clone or download this repository.
2. Open `index.html` in a browser.
3. Enter two numbers, choose an operator, and click **Calculate**.
4. Sometimes you’ll get the correct result, sometimes the faulty one.

---



please enjoy.

Note

Even when faulty, the output may sometimes match the correct result by coincidence (e.g., 2 * 2 → faulty 2 + 2 = 4).