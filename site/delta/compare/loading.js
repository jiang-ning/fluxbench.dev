'use strict';

const loading = document.getElementById('loading');
const app = document.getElementById('app');
let loadFailed = false;

function onLoadError(event) {
  loadFailed = true;
  console.error('FlowDelta failed to load a resource or initialize:', event.target, event.error);
}

window.addEventListener('error', onLoadError, true);

for (const [href, integrity] of [
  ['https://cdn.jsdelivr.net/npm/bpmn-js@18.33.1/dist/assets/diagram-js.css', 'sha256-c/mQ3NbNLtaWqmOjxzgiqX8OppoiHXbr5s8ksBER3yE='],
  ['https://cdn.jsdelivr.net/npm/bpmn-js@18.33.1/dist/assets/bpmn-js.css', 'sha256-oa3V3KR5x3mlSt2lB/JnlvTWGlrhX2zBShsBf/ZbQBU='],
  ['core/css/diff-app.css'],
]) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  if (integrity) {
    link.integrity = integrity;
    link.crossOrigin = 'anonymous';
    link.referrerPolicy = 'no-referrer';
  }
  document.head.appendChild(link);
}

function showApp() {
  app.removeAttribute('inert');
  loading.remove();
}

document.getElementById('loading-retry').addEventListener('click', () => location.reload());
document.getElementById('loading-continue').addEventListener('click', showApp);

window.addEventListener('load', () => {
  window.removeEventListener('error', onLoadError, true);
  if (!loadFailed && app.dataset.ready === 'true') {
    showApp();
    return;
  }

  loading.querySelector('.loading-spinner').hidden = true;
  document.getElementById('loading-message').textContent = 'Some files could not be loaded. Check your connection and reload the page.';
  document.getElementById('loading-retry').hidden = false;
  document.getElementById('loading-continue').hidden = app.dataset.ready !== 'true';
});
