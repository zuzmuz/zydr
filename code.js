// Initialize CodeMirror
const editor = CodeMirror.fromTextArea(document.getElementById('codeEditor'), {
    lineNumbers: true,
    mode: 'javascript',
    theme: 'dracula',
    autoCloseBrackets: true,
    matchBrackets: true,
    styleActiveLine: true,
    lineWrapping: true,
    indentUnit: 4,
    indentWithTabs: false
});

let currentFontSize = 14;
let vimModeEnabled = false;

// Vim mode toggle
document.getElementById('vimToggle').addEventListener('click', () => {
    vimModeEnabled = !vimModeEnabled;
    const btn = document.getElementById('vimToggle');
    const vimStatus = document.getElementById('vimMode');

    if (vimModeEnabled) {
        editor.setOption('keyMap', 'vim');
        btn.textContent = 'Vim: ON';
        btn.classList.add('active');
        vimStatus.style.display = 'inline';

        // Listen for vim mode changes
        CodeMirror.on(editor, 'vim-mode-change', function(e) {
            const mode = e.mode;
            const modeText = {
                'normal': '-- NORMAL --',
                'insert': '-- INSERT --',
                'visual': '-- VISUAL --',
                'visualline': '-- V-LINE --',
                'visualblock': '-- V-BLOCK --',
                'replace': '-- REPLACE --'
            };
            vimStatus.textContent = modeText[mode] || '-- ' + mode.toUpperCase() + ' --';
        });
    } else {
        editor.setOption('keyMap', 'default');
        btn.textContent = 'Vim: OFF';
        btn.classList.remove('active');
        vimStatus.style.display = 'none';
        CodeMirror.off(editor, 'vim-mode-change');
    }

    editor.focus();
});

// Update status bar
function updateStatus() {
    const cursor = editor.getCursor();
    const content = editor.getValue();
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    const chars = content.length;

    document.getElementById('lineInfo').textContent = `Line: ${cursor.line + 1}, Column: ${cursor.ch + 1}`;
    document.getElementById('charCount').textContent = `Characters: ${chars}`;
    document.getElementById('wordCount').textContent = `Words: ${words}`;
}

editor.on('cursorActivity', updateStatus);
editor.on('change', updateStatus);

// Language selector
document.getElementById('languageSelect').addEventListener('change', (e) => {
    editor.setOption('mode', e.target.value);
    document.getElementById('modeInfo').textContent = e.target.options[e.target.selectedIndex].text;

    // Update file extension
    const fileName = document.getElementById('fileName');
    const extensions = {
        'javascript': '.js',
        'python': '.py',
        'xml': '.html',
        'css': '.css',
        'sql': '.sql',
        'markdown': '.md',
        'clike': '.cpp',
        'php': '.php',
        'ruby': '.rb',
        'go': '.go'
    };

    const currentName = fileName.value;
    const lastDot = currentName.lastIndexOf('.');
    const baseName = lastDot > 0 ? currentName.substring(0, lastDot) : currentName;
    fileName.value = baseName + extensions[e.target.value];
});

// Theme selector
document.getElementById('themeSelect').addEventListener('change', (e) => {
    editor.setOption('theme', e.target.value);
});

// Font size controls
document.getElementById('fontIncrease').addEventListener('click', () => {
    currentFontSize = Math.min(currentFontSize + 2, 30);
    document.querySelector('.CodeMirror').style.fontSize = currentFontSize + 'px';
});

document.getElementById('fontDecrease').addEventListener('click', () => {
    currentFontSize = Math.max(currentFontSize - 2, 10);
    document.querySelector('.CodeMirror').style.fontSize = currentFontSize + 'px';
});

// Copy button
document.getElementById('copyBtn').addEventListener('click', () => {
    const content = editor.getValue();
    navigator.clipboard.writeText(content).then(() => {
        const btn = document.getElementById('copyBtn');
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
});

// Clear button
document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all content?')) {
        editor.setValue('');
        editor.focus();
    }
});

// Download button
document.getElementById('downloadBtn').addEventListener('click', () => {
    const content = editor.getValue();
    const fileName = document.getElementById('fileName').value || 'code.txt';
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
});

// Initialize status
updateStatus();
editor.focus();
