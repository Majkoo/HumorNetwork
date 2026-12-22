// Bootstrap ships its individual ES modules without TypeScript declarations.
declare module 'bootstrap/js/src/toast.js' {
  export default class Toast {
    constructor(element: HTMLElement, options?: { animation?: boolean; delay?: number });
    show(): void;
    dispose(): void;
  }
}
