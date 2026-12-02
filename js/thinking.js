(() => {
  'use strict';
  const toolbar = document.querySelector('[data-article-toolbar]');
  const entries = [...document.querySelectorAll('[data-topics]')];
  if (!toolbar || !entries.length) return;
  const buttons = [...toolbar.querySelectorAll('[data-filter]')];
  const count = toolbar.querySelector('[data-article-count]');
  count.textContent = `${entries.length} ${entries.length === 1 ? 'article' : 'articles'}`;
  toolbar.hidden = false;

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const topic = button.dataset.filter;
      buttons.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
      let visible = 0;
      entries.forEach(entry => {
        const matches = topic === 'all' || entry.dataset.topics.split(' ').includes(topic);
        entry.hidden = !matches;
        if (matches) visible += 1;
      });
      count.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}${topic === 'all' ? '' : ` in ${button.textContent.trim()}`}`;
    });
  });
})();
