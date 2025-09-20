import * as DOM from './domElements.js';
import * as State from './state.js';
import { updateEditor } from './editor.js';
import { updateAllCanvasColors, createBlockFromNode } from './canvas.js';
import { getDefaultTextForTag } from './utils.js';

function generateCodeRecursive(parent, level) {
    let html = '';
    const indent = '    '.repeat(level);
    Array.from(parent.children).forEach(child => {
        if (child.classList.contains('canvas-block')) {
            const tag = child.dataset.tag;
            
            let attributesString = '';
            if (child.dataset.attributes) {
                try {
                    const attributes = JSON.parse(child.dataset.attributes);
                    for (const [key, value] of Object.entries(attributes)) {
                        if (value !== null && value !== undefined) {
                            attributesString += ` ${key}="${value}"`;
                        }
                    }
                } catch (e) { console.error("Erro ao parsear atributos JSON:", e); }
            }

            const contentArea = child.querySelector('.content-area');
            let innerHtml = generateCodeRecursive(contentArea, level + 1);

            if (!innerHtml.trim() && child.dataset.textContent) {
                innerHtml = `${indent}    ${child.dataset.textContent}\n`;
            }

            if (['img', 'input', 'br', 'hr', 'source'].includes(tag)) {
                html += `${indent}<${tag}${attributesString}>\n`;
                return;
            }
            
            if (!innerHtml.trim() && !child.dataset.textContent && ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'button', 'span', 'li', 'th', 'td', 'label', 'figcaption', 'a'].includes(tag)) {
                innerHtml = `${indent}    ${getDefaultTextForTag(tag)}\n`;
            }
            
            if (innerHtml.trim()) {
                html += `${indent}<${tag}${attributesString}>\n${innerHtml}${indent}</${tag}>\n`;
            } else {
                html += `${indent}<${tag}${attributesString}></${tag}>\n`;
            }
        }
    });
    return html;
}


export function generateHtmlFromCanvas() {
    State.setUpdatingFromCanvas(true);
    const code = generateCodeRecursive(DOM.canvas, 0);
    updateEditor(code.trim());
    updateAllCanvasColors();
    setTimeout(() => State.setUpdatingFromCanvas(false), 50);
}

export function generateCanvasFromHtml(htmlString) {
    if (State.isUpdatingFromCanvas) return;
    DOM.canvas.innerHTML = '';
    try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlString, 'text/html');
        // Filtra para evitar nós de texto vazios entre os elementos do body
        const childElements = Array.from(doc.body.children);
        childElements.forEach(node => {
            if (node.nodeType === Node.ELEMENT_NODE) {
                const newBlock = createBlockFromNode(node);
                DOM.canvas.appendChild(newBlock);
            }
        });
        updateAllCanvasColors();
    } catch (error) {
        console.error("Erro ao parsear HTML:", error);
        DOM.canvas.innerHTML = `<div class="text-red-500">Erro de sintaxe no seu HTML. Verifique o código.</div>`;
    }
}
