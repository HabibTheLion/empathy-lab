/** Reusable, viewport-bounded dialog movement and resizing. */
(function () {
  'use strict';
  let drag = null;
  function centerDialog(dialog) {
    dialog.classList?.remove('dialog-window-positioned');
    dialog.style?.removeProperty('left');
    dialog.style?.removeProperty('top');
  }
  function moveDialog(dialog, left, top) {
    const rect = dialog.getBoundingClientRect();
    const viewport = document.documentElement;
    dialog.classList.add('dialog-window-positioned');
    dialog.style.left = `${Math.max(0, Math.min(left, viewport.clientWidth - rect.width))}px`;
    dialog.style.top = `${Math.max(0, Math.min(top, viewport.clientHeight - rect.height))}px`;
  }
  function resizeDialog(dialog, width, height) {
    const rect = dialog.getBoundingClientRect(),
      viewport = document.documentElement;
    const maxWidth = viewport.clientWidth - rect.left,
      maxHeight = viewport.clientHeight - rect.top;
    dialog.style.width = `${Math.max(Math.min(320, maxWidth), Math.min(width, maxWidth))}px`;
    dialog.style.height = `${Math.max(Math.min(260, maxHeight), Math.min(height, maxHeight))}px`;
  }
  function resetSize(dialog) {
    dialog.style?.removeProperty('width');
    dialog.style?.removeProperty('height');
  }
  document.addEventListener('pointerdown', (event) => {
    const handle = event.target.closest('[data-dialog-move], [data-dialog-resize]');
    if (!handle || event.button !== 0 || !event.isPrimary) return;
    const dialog = handle.closest('dialog');
    const rect = dialog.getBoundingClientRect();
    const resizing = handle.hasAttribute('data-dialog-resize');
    moveDialog(dialog, rect.left, rect.top);
    drag = {
      dialog,
      handle,
      resizing,
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
    handle.setPointerCapture(event.pointerId);
    handle.classList.add('is-dragging');
    event.preventDefault();
  });
  document.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.resizing)
      resizeDialog(
        drag.dialog,
        drag.width + event.clientX - drag.x,
        drag.height + event.clientY - drag.y,
      );
    else
      moveDialog(
        drag.dialog,
        drag.left + event.clientX - drag.x,
        drag.top + event.clientY - drag.y,
      );
  });
  function stopDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const { handle, id } = drag;
    drag = null;
    handle.classList.remove('is-dragging');
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  }
  document.addEventListener('pointerup', stopDrag);
  document.addEventListener('pointercancel', stopDrag);
  document.addEventListener('lostpointercapture', stopDrag);
  document.addEventListener('keydown', (event) => {
    const handle = event.target.closest('[data-dialog-move], [data-dialog-resize]');
    if (!handle) return;
    const resizing = handle.hasAttribute('data-dialog-resize');
    const dialog = handle.closest('dialog');
    if (event.key === 'Home') {
      event.preventDefault();
      if (resizing) resetSize(dialog);
      centerDialog(dialog);
      return;
    }
    const direction = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[event.key];
    if (!direction) return;
    event.preventDefault();
    const rect = dialog.getBoundingClientRect(),
      step = event.shiftKey ? 40 : 10;
    if (resizing) {
      moveDialog(dialog, rect.left, rect.top);
      resizeDialog(dialog, rect.width + direction[0] * step, rect.height + direction[1] * step);
    } else moveDialog(dialog, rect.left + direction[0] * step, rect.top + direction[1] * step);
  });
  window.addEventListener('resize', () => {
    const dialog = document.querySelector('dialog[data-resizable-window]');
    if (!dialog?.open || !dialog.classList.contains('dialog-window-positioned')) return;
    const rect = dialog.getBoundingClientRect();
    moveDialog(dialog, rect.left, rect.top);
    if (dialog.style.width || dialog.style.height) resizeDialog(dialog, rect.width, rect.height);
  });
  window.A11Y_DIALOG_WINDOW = { center: centerDialog, resetSize };
})();
