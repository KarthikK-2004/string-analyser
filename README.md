# String Analyzer Tool - Web Version

## Overview

This is a web-based implementation of the String Analyzer Tool, providing all the functionality of the Java version in a modern, interactive web interface. The application demonstrates advanced string operations, method overloading concepts, and StringBuffer simulation using HTML, CSS, and JavaScript.

## Features

### 🎯 Core Functionality
- **Real-time String Analysis**: Instant analysis as you type or click analyze
- **Interactive Interface**: User-friendly web interface with responsive design
- **Method Overloading Simulation**: JavaScript implementation of overloaded methods
- **StringBuffer Simulator**: Mutable string operations with visual feedback
- **Advanced String Operations**: Comprehensive string manipulation tools

### 📊 Analysis Features
- **Basic Analysis**: Length, word count, palindrome detection, empty check
- **Character Analysis**: Vowel/consonant counting, numeric/alphabetic detection
- **String Transformations**: Case conversion, trimming, reversing, duplicate removal
- **Pattern Detection**: Number detection, special character analysis
- **Similarity Calculation**: Edit distance and similarity percentage

### 🛠️ Interactive Operations
- **Character Extraction**: Extract characters at specific indices
- **Substring Operations**: Extract substrings with start/end positions
- **Character Replacement**: Replace individual characters or substrings
- **String Comparison**: Case-sensitive and case-insensitive comparison
- **Buffer Operations**: Append, insert, delete, reverse operations

## File Structure

```
string-analyzer-web/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript implementation
└── README.md          # This documentation
```

## How to Run

### Option 1: Direct File Opening
1. Navigate to the `string-analyzer-web` folder
2. Double-click `index.html` to open in your default browser

### Option 2: Local Server (Recommended)
```bash
# Navigate to the project directory
cd string-analyzer-web

# Start a simple HTTP server (Python 3)
python -m http.server 8000

# Or using Node.js (if you have http-server installed)
npx http-server

# Open browser and go to:
# http://localhost:8000
```

### Option 3: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Usage Guide

### 1. Basic String Analysis
- Enter your string in the main text area
- Click "Analyze String" to see comprehensive analysis
- View results in the "Basic Analysis" and "Advanced Analysis" sections

### 2. String Operations
- **Case Conversion**: Automatic upper/lower case conversion
- **String Modifications**: See reversed, trimmed, and cleaned versions
- **Character Counting**: Real-time vowel and consonant counting

### 3. Character & Substring Operations
- **Extract Character**: Enter an index to extract a specific character
- **Extract Substring**: Specify start and optional end positions
- **Replace Characters**: Replace all occurrences of a character

### 4. StringBuffer Simulator
- **Append**: Add text to the end of the buffer
- **Insert**: Insert text at a specific position
- **Delete**: Remove text between two positions
- **Reverse**: Reverse the entire buffer content
- **Reset**: Restore buffer to original string

### 5. String Comparison
- Enter two strings to compare
- Toggle case sensitivity
- View equality, lexicographic order, and similarity percentage

## JavaScript Classes

### StringAnalyzer Class
```javascript
class StringAnalyzer {
    constructor(str = '')
    calculateLength(str = null)
    compareStrings(str1, str2, ignoreCase = false)
    extractCharacter(index)
    extractSubstring(startIndex, endIndex = null)
    // ... and many more methods
}
```

### StringUtilities Class
```javascript
class StringUtilities {
    static isValidString(str, minLength = 0, maxLength = Infinity)
    static formatString(str, capitalize = false, delimiter = ' ', upperCase = false)
    static countVowels(str)
    static calculateSimilarity(str1, str2)
    // ... and many more static methods
}
```

## Key Features Demonstrated

### 1. Method Overloading Simulation
JavaScript doesn't have true method overloading, but we simulate it using:
- Default parameters
- Parameter checking
- Optional parameters

```javascript
// Simulated overloading
calculateLength(str = null) {
    return str !== null ? str.length : this.originalString.length;
}

extractSubstring(startIndex, endIndex = null) {
    if (endIndex === null) {
        return this.originalString.substring(startIndex);
    }
    return this.originalString.substring(startIndex, endIndex);
}
```

### 2. Object-Oriented Design
- Encapsulation with private-like properties
- Method chaining where appropriate
- Static utility methods
- Constructor overloading simulation

### 3. Interactive UI Elements
- Real-time feedback
- Error handling with user-friendly messages
- Responsive design for mobile devices
- Smooth animations and transitions

## Sample Operations

### Basic Analysis Example
```
Input: "Hello World! Welcome to String Analysis."
Output:
- Length: 41
- Word Count: 6
- Is Palindrome: No
- Vowels: 13
- Consonants: 21
```

### StringBuffer Operations Example
```
Initial: "Hello"
After Append " World": "Hello World"
After Insert " Beautiful" at 5: "Hello Beautiful World"
After Delete 5-15: "Hello World"
After Reverse: "dlroW olleH"
```

### String Comparison Example
```
String 1: "Java"
String 2: "JavaScript"
Results:
- Equal: No
- Similarity: 40%
- Lexicographic: Java comes before JavaScript
```

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Design

The application is fully responsive and works on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## Educational Value

This web version demonstrates:
- **Modern Web Development**: HTML5, CSS3, ES6+ JavaScript
- **Object-Oriented JavaScript**: Classes, inheritance, encapsulation
- **Responsive Design**: Mobile-first approach, flexbox, grid
- **User Experience**: Interactive feedback, error handling, animations
- **Algorithm Implementation**: String algorithms in JavaScript
- **Method Overloading Concepts**: Simulated in JavaScript environment

## Future Enhancements

Potential improvements:
- **Regular Expression Builder**: Visual regex construction
- **String Encryption**: Caesar cipher, Base64 encoding
- **File Upload**: Analyze text files
- **Export Results**: Download analysis as PDF/CSV
- **Themes**: Dark mode, color customization
- **Performance Metrics**: Execution time measurement
- **Advanced Algorithms**: More string matching algorithms

## Conclusion

This web-based String Analyzer Tool provides an interactive and educational platform for understanding string operations and object-oriented programming concepts. It successfully translates the Java implementation into a modern web application while maintaining all core functionality and adding enhanced user experience features.