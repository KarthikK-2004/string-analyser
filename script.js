// String Analyzer Tool - JavaScript Implementation

class StringAnalyzer {
    constructor(str = '') {
        this.originalString = str;
        this.stringBuffer = str;
    }

    // Method overloading simulation - length calculation
    calculateLength(str = null) {
        return str !== null ? str.length : this.originalString.length;
    }

    // String comparison methods
    compareStrings(str1, str2, ignoreCase = false) {
        if (ignoreCase) {
            return str1.toLowerCase() === str2.toLowerCase();
        }
        return str1 === str2;
    }

    compareStringsLexicographically(str1, str2) {
        return str1.localeCompare(str2);
    }

    // Character extraction methods
    extractCharacter(index) {
        if (index >= 0 && index < this.originalString.length) {
            return this.originalString.charAt(index);
        }
        throw new Error(`Index out of bounds: ${index}`);
    }

    extractSubstring(startIndex, endIndex = null) {
        if (endIndex === null) {
            return this.originalString.substring(startIndex);
        }
        return this.originalString.substring(startIndex, endIndex);
    }

    // String modification methods
    convertToUpperCase() {
        return this.originalString.toUpperCase();
    }

    convertToLowerCase() {
        return this.originalString.toLowerCase();
    }

    trimString() {
        return this.originalString.trim();
    }

    replaceCharacters(oldChar, newChar) {
        return this.originalString.replace(new RegExp(oldChar, 'g'), newChar);
    }

    replaceSubstring(oldStr, newStr) {
        return this.originalString.replace(new RegExp(oldStr, 'g'), newStr);
    }

    // StringBuffer operations
    appendToBuffer(str) {
        this.stringBuffer += str;
        return this.stringBuffer;
    }

    insertIntoBuffer(offset, str) {
        this.stringBuffer = this.stringBuffer.slice(0, offset) + str + this.stringBuffer.slice(offset);
        return this.stringBuffer;
    }

    deleteFromBuffer(start, end) {
        this.stringBuffer = this.stringBuffer.slice(0, start) + this.stringBuffer.slice(end);
        return this.stringBuffer;
    }

    reverseBuffer() {
        this.stringBuffer = this.stringBuffer.split('').reverse().join('');
        return this.stringBuffer;
    }

    resetBuffer() {
        this.stringBuffer = this.originalString;
        return this.stringBuffer;
    }

    // Advanced string analysis methods
    countOccurrences(ch) {
        return (this.originalString.match(new RegExp(ch, 'g')) || []).length;
    }

    countWords() {
        if (this.originalString.trim() === '') return 0;
        return this.originalString.trim().split(/\s+/).length;
    }

    isPalindrome() {
        const cleaned = this.originalString.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        return cleaned === cleaned.split('').reverse().join('');
    }

    splitString(delimiter) {
        return this.originalString.split(delimiter);
    }

    containsSubstring(substring) {
        return this.originalString.includes(substring);
    }

    findFirstOccurrence(substring) {
        return this.originalString.indexOf(substring);
    }

    findLastOccurrence(substring) {
        return this.originalString.lastIndexOf(substring);
    }

    // Getters and setters
    getOriginalString() {
        return this.originalString;
    }

    setOriginalString(str) {
        this.originalString = str;
        this.stringBuffer = str;
    }

    getStringBuffer() {
        return this.stringBuffer;
    }
}

// String Utilities Class
class StringUtilities {
    // Validation methods
    static isValidString(str, minLength = 0, maxLength = Infinity) {
        return str !== null && str !== undefined && 
               str.trim().length >= minLength && 
               str.length <= maxLength;
    }

    // Formatting methods
    static formatString(str, capitalize = false, delimiter = ' ', upperCase = false) {
        if (!this.isValidString(str)) return '';
        
        let formatted = str.trim().toLowerCase();
        
        if (delimiter !== ' ') {
            const words = formatted.split(/\s+/);
            formatted = words.join(delimiter);
        }
        
        if (upperCase) {
            formatted = formatted.toUpperCase();
        } else if (capitalize && formatted.length > 0) {
            formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
        }
        
        return formatted;
    }

    // Advanced analysis methods
    static countVowels(str) {
        if (!this.isValidString(str)) return 0;
        return (str.match(/[aeiouAEIOU]/g) || []).length;
    }

    static countConsonants(str) {
        if (!this.isValidString(str)) return 0;
        return (str.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g) || []).length;
    }

    static isNumeric(str) {
        if (!this.isValidString(str)) return false;
        return !isNaN(str) && !isNaN(parseFloat(str));
    }

    static isAlphabetic(str) {
        if (!this.isValidString(str)) return false;
        return /^[a-zA-Z\s]+$/.test(str);
    }

    static isAlphanumeric(str) {
        if (!this.isValidString(str)) return false;
        return /^[a-zA-Z0-9\s]+$/.test(str);
    }

    // String transformation methods
    static reverseString(str) {
        if (!this.isValidString(str)) return '';
        return str.split('').reverse().join('');
    }

    static reverseWords(str) {
        if (!this.isValidString(str)) return '';
        return str.trim().split(/\s+/).reverse().join(' ');
    }

    static removeSpaces(str) {
        if (!this.isValidString(str)) return '';
        return str.replace(/\s+/g, '');
    }

    static removeDuplicateCharacters(str) {
        if (!this.isValidString(str)) return '';
        return [...new Set(str)].join('');
    }

    // String similarity calculation
    static calculateSimilarity(str1, str2) {
        if (!this.isValidString(str1) || !this.isValidString(str2)) return 0.0;
        
        const maxLength = Math.max(str1.length, str2.length);
        if (maxLength === 0) return 1.0;
        
        const editDistance = this.calculateEditDistance(str1, str2);
        return (maxLength - editDistance) / maxLength;
    }

    static calculateEditDistance(str1, str2) {
        const dp = Array(str1.length + 1).fill().map(() => Array(str2.length + 1).fill(0));
        
        for (let i = 0; i <= str1.length; i++) dp[i][0] = i;
        for (let j = 0; j <= str2.length; j++) dp[0][j] = j;
        
        for (let i = 1; i <= str1.length; i++) {
            for (let j = 1; j <= str2.length; j++) {
                if (str1.charAt(i - 1) === str2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
                }
            }
        }
        
        return dp[str1.length][str2.length];
    }
}

// Global variables
let analyzer = new StringAnalyzer();

// Main analysis function
function analyzeString() {
    const inputString = document.getElementById('inputString').value;
    analyzer.setOriginalString(inputString);
    
    // Update basic analysis
    updateBasicAnalysis();
    
    // Update string operations
    updateStringOperations();
    
    // Update advanced analysis
    updateAdvancedAnalysis();
    
    // Reset buffer to original string
    analyzer.resetBuffer();
    updateBufferDisplay();
}

function updateBasicAnalysis() {
    const basicAnalysis = document.getElementById('basicAnalysis');
    const str = analyzer.getOriginalString();
    
    basicAnalysis.innerHTML = `
        <div class="analysis-item fade-in">
            <div class="label">Original String</div>
            <div class="value">"${str}"</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Length</div>
            <div class="value">${analyzer.calculateLength()}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Word Count</div>
            <div class="value">${analyzer.countWords()}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Is Palindrome</div>
            <div class="value">${analyzer.isPalindrome() ? 'Yes' : 'No'}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Is Empty</div>
            <div class="value">${str.trim() === '' ? 'Yes' : 'No'}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Contains Numbers</div>
            <div class="value">${/\d/.test(str) ? 'Yes' : 'No'}</div>
        </div>
    `;
}

function updateStringOperations() {
    const caseOperations = document.getElementById('caseOperations');
    const modificationOperations = document.getElementById('modificationOperations');
    
    caseOperations.innerHTML = `
        <div class="operation-result">
            <strong>Upper Case:</strong> "${analyzer.convertToUpperCase()}"
        </div>
        <div class="operation-result">
            <strong>Lower Case:</strong> "${analyzer.convertToLowerCase()}"
        </div>
        <div class="operation-result">
            <strong>Trimmed:</strong> "${analyzer.trimString()}"
        </div>
    `;
    
    modificationOperations.innerHTML = `
        <div class="operation-result">
            <strong>Reversed:</strong> "${StringUtilities.reverseString(analyzer.getOriginalString())}"
        </div>
        <div class="operation-result">
            <strong>Words Reversed:</strong> "${StringUtilities.reverseWords(analyzer.getOriginalString())}"
        </div>
        <div class="operation-result">
            <strong>Without Spaces:</strong> "${StringUtilities.removeSpaces(analyzer.getOriginalString())}"
        </div>
        <div class="operation-result">
            <strong>Without Duplicates:</strong> "${StringUtilities.removeDuplicateCharacters(analyzer.getOriginalString())}"
        </div>
    `;
}

function updateAdvancedAnalysis() {
    const advancedAnalysis = document.getElementById('advancedAnalysis');
    const str = analyzer.getOriginalString();
    
    advancedAnalysis.innerHTML = `
        <div class="analysis-item fade-in">
            <div class="label">Vowel Count</div>
            <div class="value">${StringUtilities.countVowels(str)}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Consonant Count</div>
            <div class="value">${StringUtilities.countConsonants(str)}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Is Numeric</div>
            <div class="value">${StringUtilities.isNumeric(str) ? 'Yes' : 'No'}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Is Alphabetic</div>
            <div class="value">${StringUtilities.isAlphabetic(str) ? 'Yes' : 'No'}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Is Alphanumeric</div>
            <div class="value">${StringUtilities.isAlphanumeric(str) ? 'Yes' : 'No'}</div>
        </div>
        <div class="analysis-item fade-in">
            <div class="label">Character 'a' Count</div>
            <div class="value">${analyzer.countOccurrences('a')}</div>
        </div>
    `;
}

// Character and substring operations
function extractCharacter() {
    const index = parseInt(document.getElementById('charIndex').value);
    const result = document.getElementById('charResult');
    
    try {
        const char = analyzer.extractCharacter(index);
        result.innerHTML = `Character at index ${index}: '<strong>${char}</strong>'`;
        result.className = 'result-display success';
    } catch (error) {
        result.innerHTML = `Error: ${error.message}`;
        result.className = 'result-display error';
    }
}

function extractSubstring() {
    const startIndex = parseInt(document.getElementById('startIndex').value);
    const endIndex = document.getElementById('endIndex').value;
    const result = document.getElementById('substringResult');
    
    try {
        const substring = endIndex === '' ? 
            analyzer.extractSubstring(startIndex) : 
            analyzer.extractSubstring(startIndex, parseInt(endIndex));
        
        result.innerHTML = `Substring: "<strong>${substring}</strong>"`;
        result.className = 'result-display success';
    } catch (error) {
        result.innerHTML = `Error: Invalid indices`;
        result.className = 'result-display error';
    }
}

function replaceCharacters() {
    const oldChar = document.getElementById('oldChar').value;
    const newChar = document.getElementById('newChar').value;
    const result = document.getElementById('replaceResult');
    
    if (oldChar === '' || newChar === '') {
        result.innerHTML = 'Please enter both old and new characters';
        result.className = 'result-display warning';
        return;
    }
    
    const replaced = analyzer.replaceCharacters(oldChar, newChar);
    result.innerHTML = `Result: "<strong>${replaced}</strong>"`;
    result.className = 'result-display success';
}

// StringBuffer operations
function updateBufferDisplay() {
    document.getElementById('bufferContent').textContent = `"${analyzer.getStringBuffer()}"`;
}

function appendToBuffer() {
    const text = document.getElementById('appendText').value;
    if (text) {
        analyzer.appendToBuffer(text);
        updateBufferDisplay();
        document.getElementById('appendText').value = '';
    }
}

function insertIntoBuffer() {
    const index = parseInt(document.getElementById('insertIndex').value);
    const text = document.getElementById('insertText').value;
    
    if (!isNaN(index) && text) {
        try {
            analyzer.insertIntoBuffer(index, text);
            updateBufferDisplay();
            document.getElementById('insertIndex').value = '';
            document.getElementById('insertText').value = '';
        } catch (error) {
            alert('Invalid index for insertion');
        }
    }
}

function deleteFromBuffer() {
    const start = parseInt(document.getElementById('deleteStart').value);
    const end = parseInt(document.getElementById('deleteEnd').value);
    
    if (!isNaN(start) && !isNaN(end)) {
        try {
            analyzer.deleteFromBuffer(start, end);
            updateBufferDisplay();
            document.getElementById('deleteStart').value = '';
            document.getElementById('deleteEnd').value = '';
        } catch (error) {
            alert('Invalid indices for deletion');
        }
    }
}

function reverseBuffer() {
    analyzer.reverseBuffer();
    updateBufferDisplay();
}

function resetBuffer() {
    analyzer.resetBuffer();
    updateBufferDisplay();
}

// String comparison
function compareStrings() {
    const str1 = document.getElementById('compareString1').value;
    const str2 = document.getElementById('compareString2').value;
    const ignoreCase = document.getElementById('ignoreCase').checked;
    const results = document.getElementById('comparisonResults');
    
    if (!str1 || !str2) {
        results.innerHTML = '<div class="comparison-result warning">Please enter both strings to compare</div>';
        return;
    }
    
    const isEqual = analyzer.compareStrings(str1, str2, ignoreCase);
    const lexicographic = analyzer.compareStringsLexicographically(str1, str2);
    const similarity = StringUtilities.calculateSimilarity(str1, str2);
    
    results.innerHTML = `
        <div class="comparison-result">
            <strong>Equal:</strong> ${isEqual ? 'Yes' : 'No'} ${ignoreCase ? '(case ignored)' : '(case sensitive)'}
        </div>
        <div class="comparison-result">
            <strong>Lexicographic Comparison:</strong> ${lexicographic === 0 ? 'Equal' : lexicographic < 0 ? 'String 1 comes before String 2' : 'String 1 comes after String 2'}
        </div>
        <div class="comparison-result">
            <strong>Similarity:</strong> ${(similarity * 100).toFixed(2)}%
        </div>
        <div class="comparison-result">
            <strong>Length Comparison:</strong> String 1: ${str1.length}, String 2: ${str2.length}
        </div>
    `;
}

// Utility functions
function clearAll() {
    document.getElementById('inputString').value = '';
    document.getElementById('basicAnalysis').innerHTML = '';
    document.getElementById('caseOperations').innerHTML = '';
    document.getElementById('modificationOperations').innerHTML = '';
    document.getElementById('advancedAnalysis').innerHTML = '';
    document.getElementById('charResult').innerHTML = '';
    document.getElementById('substringResult').innerHTML = '';
    document.getElementById('replaceResult').innerHTML = '';
    document.getElementById('comparisonResults').innerHTML = '';
    
    // Clear all input fields
    const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');
    inputs.forEach(input => input.value = '');
    
    analyzer = new StringAnalyzer();
    updateBufferDisplay();
}

function loadSample() {
    const samples = [
        "The quick brown fox jumps over the lazy dog",
        "A man a plan a canal Panama",
        "Programming is fun and challenging!",
        "Hello World! Welcome to String Analysis.",
        "12345 Numbers and Letters ABC",
        "Madam Arora teaches malayalam",
        "Level up your coding skills today!"
    ];
    
    const randomSample = samples[Math.floor(Math.random() * samples.length)];
    document.getElementById('inputString').value = randomSample;
    analyzeString();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load initial sample
    loadSample();
    
    // Add event listeners for Enter key
    document.getElementById('inputString').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            analyzeString();
        }
    });
    
    // Add event listeners for comparison inputs
    document.getElementById('compareString1').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            compareStrings();
        }
    });
    
    document.getElementById('compareString2').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            compareStrings();
        }
    });
});