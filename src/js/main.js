import { initialHtml } from './utils.js';
import { createMonacoEditor } from './editor.js';
import { generateCanvasFromHtml } from './syncViews.js';
import { initializeEventListeners } from './eventListeners.js';

async function initialize() {
    // 1. Cria a instância do Monaco Editor
    await createMonacoEditor();
    
    // 2. Gera a visualização inicial no canvas a partir do HTML inicial
    generateCanvasFromHtml(initialHtml);
    
    // 3. Configura todos os event listeners
    initializeEventListeners();
}

// Inicia o app quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initialize);
