import { nestingColors } from './utils.js';
import { handleBlockDragStart, handleDragOver, handleDragLeave, handleDrop } from './dragDrop.js';
import { generateHtmlFromCanvas } from './syncViews.js';
import * as DOM from './domElements.js';

function makeBlockInteractive(block) {
    block.setAttribute('draggable', 'true');
    block.addEventListener('dragstart', handleBlockDragStart);
    block.addEventListener('dragover', handleDragOver);
    block.addEventListener('dragleave', handleDragLeave);
    block.addEventListener('drop', handleDrop);
}

export function createBlock(tag, content = null) {
    const block = document.createElement('div');
    block.id = 'block-' + Date.now() + Math.random();
    block.className = 'canvas-block';
    block.dataset.tag = tag;

    const header = document.createElement('div');
    header.className = 'canvas-block-header';

    const tagName = document.createElement('span');
    tagName.className = 'tag-name';
    tagName.textContent = `<${tag}>`;
    
    const deleteBtn = document.createElement('div');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.onclick = (e) => {
        e.stopPropagation();
        block.remove();
        generateHtmlFromCanvas();
    };
    
    header.appendChild(tagName);
    header.appendChild(deleteBtn);

    const contentPreview = document.createElement('div');
    contentPreview.className = 'content-preview';
    if (content) {
        if (typeof content === 'string') {
            contentPreview.textContent = content;
        } else { 
            contentPreview.appendChild(content);
        }
    }

    const contentArea = document.createElement('div');
    contentArea.className = 'content-area';
    
    if (['img', 'input', 'br', 'hr', 'source'].includes(tag)) {
        contentArea.style.display = 'none';
    }

    block.appendChild(header);
    block.appendChild(contentPreview);
    block.appendChild(contentArea);
    
    makeBlockInteractive(block);
    return block;
}

export function createBlockFromNode(node) {
    const tag = node.tagName.toLowerCase();
    let previewContent = null;

    const textChild = Array.from(node.childNodes).find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
    if (textChild) {
        previewContent = textChild.textContent.trim();
    }

    if (tag === 'img') {
        const imgPreview = document.createElement('img');
        imgPreview.src = node.getAttribute('src') || 'https://placehold.co/100x50?text=IMG';
        imgPreview.alt = node.getAttribute('alt') || '';
        imgPreview.className = 'img-preview';
        previewContent = imgPreview;
    } else if (tag === 'a') {
        previewContent = `🔗 ${node.textContent.trim()}`;
    }

    const block = createBlock(tag, previewContent);
    
    const attributes = {};
    for (const attr of node.attributes) {
        attributes[attr.name] = attr.value;
    }
    block.dataset.attributes = JSON.stringify(attributes);

    if (textChild) {
        block.dataset.textContent = textChild.textContent.trim();
    } else {
        block.dataset.textContent = '';
    }

    const contentArea = block.querySelector('.content-area');
    Array.from(node.childNodes).forEach(childNode => {
        if (childNode.nodeType === Node.ELEMENT_NODE) {
            contentArea.appendChild(createBlockFromNode(childNode));
        }
    });
    return block;
}

function updateColorsRecursive(parentElement, level) {
    const children = Array.from(parentElement.children).filter(el => el.classList.contains('canvas-block'));
    children.forEach(block => {
        const color = nestingColors[level % nestingColors.length];
        block.style.backgroundColor = color.bg;
        block.style.borderColor = color.border;
        const contentArea = block.querySelector('.content-area');
        if (contentArea) {
            updateColorsRecursive(contentArea, level + 1);
        }
    });
}

export function updateAllCanvasColors() {
    updateColorsRecursive(DOM.canvas, 0);
}
