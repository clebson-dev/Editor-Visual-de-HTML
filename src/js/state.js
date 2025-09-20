export let draggedElement = null;
export let isUpdatingFromCanvas = false;

export function setDraggedElement(element) {
    draggedElement = element;
}

export function setUpdatingFromCanvas(value) {
    isUpdatingFromCanvas = value;
}