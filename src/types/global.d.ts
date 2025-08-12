declare global {
  interface Window {
    AOS: {
      init: (options?: Record<string, unknown>) => void;
    };
    bootstrap: {
      Modal: new (element: HTMLElement | string, options?: Record<string, unknown>) => {
        show: () => void;
        hide: () => void;
        dispose: () => void;
      };
    };
  }
}

export {}; 