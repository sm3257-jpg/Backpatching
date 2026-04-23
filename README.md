# Backpatching Switch Case Simulator

A web-based interactive tool that helps visualize and understand **backpatching in switch-case statements** - a fundamental concept in compiler design.

## Overview

This project provides a step-by-step simulation of how the backpatching technique works in switch-case statements during the compilation process. It's designed as an educational tool for students learning compiler design and intermediate code generation.

## Features

- 🎯 **Interactive Simulation** - Enter switch-case code and visualize the backpatching process
- 📊 **Step-by-Step Breakdown** - See each stage of the compilation process
- 🎨 **Clean UI** - Modern, user-friendly interface with real-time feedback
- 🔧 **Easy to Use** - Simple form-based input with automatic parsing
- 📝 **Example Templates** - Pre-filled placeholder with standard switch-case syntax

## Project Structure

```
backpatching/
├── index.html          # Main HTML interface
├── style.css           # Styling and layout
├── script.js           # Core simulation logic
├── read_ppt.py         # Utility for reading PowerPoint presentations
└── README.md           # Documentation
```

## How to Use

1. **Open the Application**
   - Open `index.html` in your web browser

2. **Enter Code**
   - Paste or type your switch-case code in the text area
   - Example:
     ```c
     switch (E) {
       case 1:
         A = B;
         break;
       case 2:
         C = D;
         break;
       default:
         E = F;
     }
     ```

3. **Simulate**
   - Click the "Simulate Backpatching" button
   - View the step-by-step breakdown of the backpatching process

4. **Clear**
   - Click "Clear" to reset the interface and enter new code

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and responsive design
- **JavaScript (Vanilla)** - Simulation logic and DOM manipulation
- **Python** - Utility for reading presentation files

## Installation

No installation required! This is a standalone web application.

### Local Setup
1. Clone or download this repository
2. Open `index.html` directly in your browser
3. Start using the simulator

### With Python (Optional)
If you want to extract content from the PowerPoint presentation:
```bash
python read_ppt.py
```

## What is Backpatching?

Backpatching is a compiler optimization technique used in the code generation phase. In switch-case statements, it helps resolve forward references and generate efficient target addresses for case statements. This simulator demonstrates:

- How the compiler handles `switch` expressions
- Address assignment for each `case` label
- Management of the `default` case
- Jump address resolution

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with ES6 JavaScript support

## Learning Resources

This tool is ideal for:
- Computer Science students studying compiler design
- Practitioners learning about intermediate code generation
- Anyone interested in understanding low-level program execution

## Files Description

| File | Purpose |
|------|---------|
| `index.html` | User interface with input form and output display |
| `script.js` | Backpatching simulation algorithm and parsing logic |
| `style.css` | Responsive styling and layout |
| `read_ppt.py` | Python utility to extract text from PowerPoint files |

## Notes

- The parser uses simplified regex-based matching for educational purposes
- Supports standard C/Java-like switch-case syntax
- Perfect for demonstrating compiler concepts in classroom settings

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve the simulator.

## License

This project is open source and available under the MIT License.

## Author

Created as an educational tool for learning compiler design concepts.

---

**Happy Learning! 🚀**
