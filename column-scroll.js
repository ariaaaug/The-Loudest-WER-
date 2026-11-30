/* Place the shared performance area first in each Studio mode. */
(() => {
  const aiGrid = document.querySelector('.ai-create-grid');
  const performance = document.querySelector('.ai-performance-result');
  aiGrid.prepend(performance);
  aiGrid.append(performance.querySelector('.ai-result-actions'));
  performance.after(aiGrid.querySelector('.layout-eleven'), aiGrid.querySelector('.ai-input-column'));

  const manualStage = document.querySelector('.manual-stage-dock');
  const rail = document.querySelector('.scene-rail');
  function arrangeManualStage() {
    if (document.body.dataset.studioView !== 'manual') return;
    manualStage.append(rail);
    document.querySelector('#petMixer').after(document.querySelector('.bottom-row'));
  }

  window.addEventListener('hashchange', arrangeManualStage);
  arrangeManualStage();
})();
