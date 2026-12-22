declare module 'bootstrap/js/src/offcanvas.js' {
  export default class Offcanvas {
    constructor(element: HTMLElement);
    show(): void;
    hide(): void;
    dispose(): void;
  }
}

declare module 'bootstrap/js/src/modal.js' {
  export default class Modal {
    constructor(element: HTMLElement);
    show(): void;
    hide(): void;
    dispose(): void;
  }
}
