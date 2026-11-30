/* Arrange the stage and its tools in each Studio mode. */
(() => {
  const aiGrid = document.querySelector('.ai-create-grid');
  const performance = document.querySelector('.ai-performance-result');
  const aiTools = document.createElement('div');
  aiTools.className = 'studio-ai-tools';
  const backing = aiGrid.querySelector('.layout-eleven');
  const petMusic = aiGrid.querySelector('.ai-input-column');
  backing.id = 'studioBackingTools';
  petMusic.id = 'studioPetMusicTools';

  const musicSwitch = document.createElement('div');
  musicSwitch.className = 'studio-music-switch';
  musicSwitch.setAttribute('role', 'group');
  musicSwitch.setAttribute('aria-label', 'Music type');
  musicSwitch.innerHTML = '<button type="button" class="soft" aria-controls="studioBackingTools" aria-pressed="true">Backing music</button><button type="button" class="soft" aria-controls="studioPetMusicTools" aria-pressed="false">Pet music</button>';
  const [backingButton, petButton] = musicSwitch.querySelectorAll('button');
  function showMusicPanel(showBacking) {
    backing.hidden = !showBacking;
    petMusic.hidden = showBacking;
    backingButton.setAttribute('aria-pressed', String(showBacking));
    petButton.setAttribute('aria-pressed', String(!showBacking));
  }
  backingButton.addEventListener('click', () => showMusicPanel(true));
  petButton.addEventListener('click', () => showMusicPanel(false));
  showMusicPanel(true);
  aiTools.append(musicSwitch, backing, petMusic, performance.querySelector('.ai-result-actions'));
  const bandTools = document.createElement('div');
  bandTools.className = 'studio-stage-band';
  bandTools.append(petMusic.querySelector('.ai-performer-details'));
  performance.append(bandTools);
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
