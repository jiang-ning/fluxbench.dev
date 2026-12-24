'use strict';

ModelDiff.mountApp(document.getElementById('app'), {
  fileInputs: true,
  logoUrl: '../assets/flowdelta.svg',
});
document.getElementById('app').dataset.ready = 'true';
