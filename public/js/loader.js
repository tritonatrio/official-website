(function() {
  'use strict';

  const minimumDisplayTime = 750;
  const maximumDisplayTime = 3000;
  const fadeDuration = 300;
  let dismissalStarted = false;
  let fallbackTimer;

  function dismissLoader() {
    if (dismissalStarted) {
      return;
    }

    dismissalStarted = true;
    window.clearTimeout(fallbackTimer);

    const remainingTime = Math.max(
      0,
      minimumDisplayTime - performance.now(),
    );

    window.setTimeout(function() {
      const loader = document.querySelector('.loader-wrapper');
      if (!loader) {
        return;
      }

      loader.classList.add('zero-opacity');
      window.setTimeout(function() {
        loader.classList.add('hidden');
      }, fadeDuration);
    }, remainingTime);
  }

  fallbackTimer = window.setTimeout(dismissLoader, maximumDisplayTime);

  if (document.readyState === 'complete') {
    dismissLoader();
  } else {
    window.addEventListener('load', dismissLoader, { once: true });
  }
})();
