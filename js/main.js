(() => {
  const initialize = () => {
    if (window.RogiApp && typeof window.RogiApp.initPipeAnimation === 'function') {
      window.RogiApp.initPipeAnimation();
    }
  };

  initialize();
})();
