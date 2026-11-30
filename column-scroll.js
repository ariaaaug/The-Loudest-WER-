/* Arrange the stage and its tools in each Studio mode. */
(() => {
  const aiGrid = document.querySelector('.ai-create-grid');
  const performance = document.querySelector('.ai-performance-result');
  const aiTools = document.createElement('div');
  aiTools.className = 'studio-ai-tools';
  aiTools.append(
    aiGrid.querySelector('.layout-eleven'),
    aiGrid.querySelector('.ai-input-column'),
    performance.querySelector('.ai-result-actions')
  );
  aiGrid.prepend(performance);
  performance.after(aiTools);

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
