export class DatapadMediaViewer {
  constructor() {
    this.element = null;
    this.image = null;
    this.closeButton = null;
    this.loadingRequestId = 0;
  }

  open({ src, alt, initiator, onClose }) {
    this.loadingRequestId += 1;
    const requestId = this.loadingRequestId;
    this.initiator = initiator;
    this.onClose = onClose;

    const element = document.createElement('section');
    element.className = 'datapad-media-viewer';
    element.setAttribute('role', 'dialog');
    element.setAttribute('aria-modal', 'true');
    element.setAttribute('aria-label', alt || 'Enlarged photograph');

    const image = document.createElement('img');
    image.className = 'datapad-media-viewer__image';
    image.alt = alt || 'Photograph';
    image.decoding = 'async';

    const loading = document.createElement('p');
    loading.className = 'datapad-media-viewer__status';
    loading.setAttribute('role', 'status');
    loading.textContent = 'LOADING PHOTOGRAPH';

    const fallback = document.createElement('p');
    fallback.className = 'datapad-media-viewer__fallback';
    fallback.setAttribute('role', 'status');
    fallback.textContent = 'PHOTOGRAPH UNAVAILABLE';
    fallback.hidden = true;

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'datapad-media-viewer__close';
    close.setAttribute('aria-label', 'Close enlarged photograph');
    close.textContent = '×';
    close.addEventListener('click', () => this.close());

    element.append(image, loading, fallback, close);

    image.addEventListener('load', () => {
      if (requestId !== this.loadingRequestId) return;
      loading.hidden = true;
      fallback.hidden = true;
      image.hidden = false;
    }, { once: true });
    image.addEventListener('error', () => {
      if (requestId !== this.loadingRequestId) return;
      loading.hidden = true;
      image.hidden = true;
      fallback.hidden = false;
    }, { once: true });

    this.element = element;
    this.image = image;
    this.closeButton = close;
    image.src = src;
    this._closeHandler = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        this.close();
      }
    };
    element.addEventListener('keydown', this._closeHandler);
    return element;
  }

  close(options = {}) {
    if (!this.element) return;
    this.loadingRequestId += 1;
    if (this._closeHandler) {
      this.element.removeEventListener('keydown', this._closeHandler);
    }
    this.element.remove();
    this.element = null;
    this.image = null;
    const initiator = this.initiator;
    this.initiator = null;
    const onClose = this.onClose;
    this.onClose = null;
    if (options.restoreFocus !== false && typeof onClose === 'function') onClose();
    if (options.restoreFocus !== false && initiator instanceof HTMLElement) {
      requestAnimationFrame(() => initiator.focus({ preventScroll: true }));
    }
  }

  isOpen() {
    return Boolean(this.element);
  }

  focusClose() {
    this.closeButton?.focus({ preventScroll: true });
  }

  handleResize() {
    if (!this.element) return;
    this.element.querySelector('.datapad-media-viewer__image')?.classList.toggle(
      'datapad-media-viewer__image--ready',
      this.element.querySelector('.datapad-media-viewer__image')?.naturalWidth > 0
    );
  }
}
