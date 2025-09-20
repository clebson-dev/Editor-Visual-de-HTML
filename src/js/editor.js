import * as DOM from './domElements.js';
import { initialHtml } from './utils.js';
import { generateCanvasFromHtml } from './syncViews.js';

let editorInstance = null;
let debounceTimer;

export function createMonacoEditor() {
    return new Promise((resolve) => {
        require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.33.0/min/vs' }});
        require(['vs/editor/editor.main'], () => {
            editorInstance = monaco.editor.create(DOM.monacoEditorContainer, {
                value: initialHtml,
                language: 'html',
                theme: 'vs-dark',
                fontFamily: 'Fira Code',
                fontSize: 11,
                lineHeight: 16,
                automaticLayout: true,
                minimap: { enabled: false },
                wrappingIndent: "indent"
            });

            editorInstance.onDidChangeModelContent(() => {
                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    generateCanvasFromHtml(editorInstance.getValue());
                }, 500);
            });
            
            resolve(editorInstance);
        });
    });
}

export function updateEditor(code) {
    if (editorInstance) {
        editorInstance.setValue(code);
    }
}

export function getEditorValue() {
    return editorInstance ? editorInstance.getValue() : '';
}
