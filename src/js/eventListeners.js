// src/js/eventListeners.js

import * as DOM from './domElements.js';
import * as State from './state.js';
import { getEditorValue } from './editor.js';
import { handleDragOver, handleDragLeave, handleDrop } from './dragDrop.js';

function closePreviewModal() {
    DOM.previewModal.classList.add('hidden');
    DOM.previewIframe.srcdoc = '';
}

export function initializeEventListeners() {
    DOM.palette.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('palette-block')) {
            e.dataTransfer.setData('text/plain', e.target.dataset.tag);
            State.setDraggedElement(e.target);
            setTimeout(() => e.target.classList.add('dragging'), 0);
        }
    });

    document.addEventListener('dragend', () => {
        if (State.draggedElement) {
            State.draggedElement.classList.remove('dragging');
            State.setDraggedElement(null);
        }
    });

    DOM.canvas.addEventListener('dragover', handleDragOver);
    DOM.canvas.addEventListener('dragleave', handleDragLeave);
    DOM.canvas.addEventListener('drop', handleDrop);

    let lastHoveredBlock = null;
    DOM.canvas.addEventListener('mouseover', e => {
        const currentBlock = e.target.closest('.canvas-block');

        if (currentBlock === lastHoveredBlock) return;

        if (lastHoveredBlock) {
            lastHoveredBlock.classList.remove('show-delete-btn');
        }

        if (currentBlock) {
            currentBlock.classList.add('show-delete-btn');
            lastHoveredBlock = currentBlock;
        }
    });

    DOM.canvas.addEventListener('mouseleave', () => {
        if (lastHoveredBlock) {
            lastHoveredBlock.classList.remove('show-delete-btn');
            lastHoveredBlock = null;
        }
    });

    DOM.copyCodeBtn.addEventListener('click', () => {
        const code = getEditorValue();
        navigator.clipboard.writeText(code).then(() => {
            const originalContent = DOM.copyCodeBtn.innerHTML;
            DOM.copyCodeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="text-green-600" viewBox="0 0 16 16"><path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425a.247.247 0 0 1 .02-.022z"/></svg>`;
            setTimeout(() => { DOM.copyCodeBtn.innerHTML = originalContent; }, 2000);
        });
    });

    // ▼▼▼ ESTE É O ÚNICO BLOCO QUE FOI ALTERADO ▼▼▼
    DOM.previewBtn.addEventListener('click', () => {
        const code = getEditorValue();
        
        // Removemos o script do Tailwind daqui para usar o estilo padrão do navegador
        const iframeContent = `
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <title>Pré-visualização</title>
            </head>
            <body>
                ${code}
            </body>
            </html>`;
        
        DOM.previewIframe.srcdoc = iframeContent;
        DOM.previewModal.classList.remove('hidden');
    });
    // ▲▲▲ FIM DO BLOCO ALTERADO ▲▲▲

    DOM.closePreviewBtn.addEventListener('click', closePreviewModal);
    DOM.previewModal.addEventListener('click', (e) => {
        if (e.target === DOM.previewModal) closePreviewModal();
    });
}