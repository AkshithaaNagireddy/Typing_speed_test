# TypeSwift – Glassmorphic Typing Speed Test ⌨️✨

An interactive, responsive typing speed and accuracy testing web application built with vanilla JavaScript, featuring a dual-box layout ("see above, type below") and a modern frosted glassmorphic UI.

---

## 🚀 Features

- **👀 Dual-Box Interface**: Top reference box for displaying paragraphs with real-time character-by-character validation; bottom input box for active typing.
- **⚡ Real-Time Metrics**: Live computation of:
  - **WPM (Words Per Minute)**
  - **Accuracy Percentage (%)**
  - **Mistakes Counter**
  - **CPM (Characters Per Minute)**
- **⏱️ Configurable Durations**: Test options for 30s, 60s, and 120s countdown intervals.
- **🎨 Glassmorphic Design**: Frosted glass containers (`backdrop-filter`), ambient background glow effects, and modern card styling.
- **🏆 Results Modal**: Pop-up summary displaying overall speed, accuracy, characters typed, and errors on test completion.
- **📱 Responsive Layout**: Adapts smoothly across desktops, tablets, and mobile screens.

---

## 📁 Project Structure

```text
typing-speed-test/
│
├── index.html       # Semantic HTML layout and modal dialogs
├── style.css        # Glassmorphic styling, animations, and themes
├── script.js        # Timer logic, typing calculations, and DOM manipulation
└── README.md        # Project documentation
