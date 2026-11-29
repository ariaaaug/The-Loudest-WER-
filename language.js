// Translate presentation text in place so the audio engine and form state keep running.
(() => {
  const nav = document.querySelector('.topnav');
  if (!nav) return;
  const words = new Map(Object.entries(window.WERChinese));
  const originals = new WeakMap();
  const attrs = ['aria-label', 'title', 'placeholder'];
  const skip = 'script,style,input:not([placeholder]):not([aria-label]),[contenteditable=true],[translate=no],.track-name strong,#vinylTitle,.recent-song b,.saved-voice small';
  const key = 'wer-interface-language';
  let chinese = false;
  try { chinese = localStorage.getItem(key) === 'zh-CN'; } catch {}
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'plain language-toggle';
  button.setAttribute('translate', 'no');
  nav.append(button);

  function phrase(source) {
    if (words.has(source)) return words.get(source);
    const parts = source.match(/^([^a-zA-Z0-9]*)([a-zA-Z].*?)([ ↗→✓]*)$/u);
    if (parts && words.has(parts[2])) return parts[1] + words.get(parts[2]) + parts[3];
    if (source.includes(' · ')) return source.split(' · ').map(phrase).join(' · ');
    const duration = source.match(/^about (.+)$/);
    if (duration) return '约 ' + duration[1].replace(/(\d+)m/g, '$1 分').replace(/(\d+)s/g, '$1 秒');
    const count = source.match(/^(\d+) (bars|beats|colors|pets|seconds)$/);
    if (count) return count[1] + ' ' + ({bars:'小节',beats:'拍',colors:'色',pets:'只宠物',seconds:'秒'})[count[2]];
    return source;
  }

  function update(node, field, current) {
    if (!current) return;
    if (field === 'text' && node.parentElement?.closest('textarea')) return;
    const previous = originals.get(node)?.get(field);
    const source = previous && previous.output === current ? previous.source : current;
    const result = chinese ? source.replace(/\S(?:[\s\S]*\S)?/, phrase) : source;
    if (result === current) return;
    if (!originals.has(node)) originals.set(node, new Map());
    originals.get(node).set(field, {source, output: result});
    if (field === 'text') node.data = result;
    else node.setAttribute(field, result);
  }

  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && !node.parentElement.closest(skip)) update(node, 'text', node.data);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(skip)) return;
    for (const field of attrs) update(node, field, node.getAttribute(field));
    // Options without an explicit value derive their submitted value from their label.
    if (node.tagName === 'OPTION' && !node.hasAttribute('value')) node.value = node.text;
    if (node.matches('textarea,input')) return;
    for (const child of node.childNodes) visit(child);
  }

  function apply() {
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    button.textContent = chinese ? 'English' : '中文';
    button.lang = chinese ? 'en' : 'zh-CN';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到简体中文');
    visit(document.body);
    visit(document.querySelector('title'));
  }
  button.addEventListener('click', () => {
    chinese = !chinese;
    try { localStorage.setItem(key, chinese ? 'zh-CN' : 'en'); } catch {}
    apply();
  });
  apply();
  const observer = new MutationObserver(records => {
    if (!chinese) return;
    for (const record of records) {
      if (record.type === 'childList') record.addedNodes.forEach(visit);
      else if (record.type === 'attributes') {
        if (!record.target.closest(skip)) update(record.target, record.attributeName, record.target.getAttribute(record.attributeName));
      } else visit(record.target);
    }
  });
  observer.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attrs});
  observer.observe(document.querySelector('title'), {childList:true, subtree:true, characterData:true});
})();
