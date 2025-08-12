declare global {
  interface Window {
    AOS: {
      init: (options?: any) => void;
    };
    bootstrap: {
      Modal: new (element: HTMLElement | string, options?: any) => any;
    };
  }
}

export {}; 