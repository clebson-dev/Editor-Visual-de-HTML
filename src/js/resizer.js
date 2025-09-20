import { monacoEditor } from './editor.js';

export function initializeResizer() {
    const handle = document.getElementById('resize-handle');
    const editorPanel = document.getElementById('editor-panel');
    const mainContainer = document.getElementById('main-container');

    let isResizing = false;

    handle.addEventListener('mousedown', (e) => {
        isResizing = true;
        // Adiciona uma classe ao body para evitar seleção de texto e mudar o cursor
        document.body.classList.add('resizing');

        // Adiciona os listeners no documento para capturar o movimento do mouse em qualquer lugar
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    });

    function handleMouseMove(e) {
        if (!isResizing) return;

        // Calcula a nova largura do painel do editor
        const containerRect = mainContainer.getBoundingClientRect();
        const newEditorWidth = e.clientX - containerRect.left;

        // Impõe uma largura mínima e máxima para os painéis
        const minWidth = 250; // Largura mínima em pixels
        const containerWidth = mainContainer.offsetWidth;
        const handleWidth = handle.offsetWidth;
        const palettePanel = document.getElementById('palette-panel');
        
        // Garante que o painel do meio e da direita também tenham uma largura mínima
        const maxEditorWidth = containerWidth - (palettePanel.offsetWidth + handleWidth + minWidth);

        if (newEditorWidth > minWidth && newEditorWidth < maxEditorWidth) {
            editorPanel.style.width = `${newEditorWidth}px`;
        }
        
        // Avisa ao Monaco Editor que ele precisa se reajustar
        if (monacoEditor) {
            monacoEditor.layout();
        }
    }

    function handleMouseUp() {
        isResizing = false;
        document.body.classList.remove('resizing');
        
        // Remove os listeners do documento
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);

        // Dispara um último reajuste para garantir
        if (monacoEditor) {
            monacoEditor.layout();
        }
    }
}
