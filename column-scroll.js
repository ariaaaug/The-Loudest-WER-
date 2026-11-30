/* Place the shared performance area first in each Studio mode. */
(() => {
  const aiGrid = document.querySelector('.ai-create-grid');
  const performance = document.querySelector('.ai-performance-result');
  aiGrid.prepend(performance);
  performance.after(aiGrid.querySelector('.ai-input-column'));

  const manualStage = document.querySelector('.manual-stage-dock');
  const rail = document.querySelector('.scene-rail');
  const heading = document.createElement('div');
  heading.className = 'ai-result-heading manual-performance-heading';
  heading.innerHTML = '<h2>Your pet performance</h2><p>Choose a scene, move your pets, then listen and save.</p>';
  manualStage.prepend(heading);

  function arrangeManualStage() {
    if (document.body.dataset.studioView !== 'manual') return;
    manualStage.insertBefore(rail, manualStage.querySelector('.bottom-row'));
  }

  window.addEventListener('hashchange', arrangeManualStage);
  arrangeManualStage();
})();
