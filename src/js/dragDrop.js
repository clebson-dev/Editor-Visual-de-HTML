import * as State from './state.js';
import { createBlock } from './canvas.js';
import { generateHtmlFromCanvas } from './syncViews.js';

let dragLeaveTimer;

export function handleBlockDragStart(e) {
    e.stopPropagation();
    e.dataTransfer.setData('text/block-id', e.target.id);
    State.setDraggedElement(e.target);
    setTimeout(() => e.target.classList.add('dragging'), 0);
}

export function handleDragOver(e) {
    e.preventDefault();
    clearTimeout(dragLeaveTimer);
    const target = e.target.closest('.content-area, #canvas');
    if (target) {
        target.classList.add('drag-over');
    }
}

export function handleDragLeave(e) {
    const target = e.target.closest('.content-area, #canvas');
    if (target) {
        dragLeaveTimer = setTimeout(() => {
            target.classList.remove('drag-over');
        }, 50);
    }
}

export function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(dragLeaveTimer);
    const target = e.target.closest('.content-area, #canvas');
    if (target) {
        target.classList.remove('drag-over');
        const newTag = e.dataTransfer.getData('text/plain');
        const movedBlockId = e.dataTransfer.getData('text/block-id');

        if (newTag) {
            const newBlock = createBlock(newTag);
            newBlock.dataset.attributes = "{}"; 
            newBlock.dataset.textContent = "";
            target.appendChild(newBlock);
        } else if (movedBlockId) {
            const movedBlock = document.getElementById(movedBlockId);
            if (movedBlock && movedBlock !== target && !target.contains(movedBlock)) {
                target.appendChild(movedBlock);
            }
        }
        generateHtmlFromCanvas();
    }
}

