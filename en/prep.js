'use strict';
(() => {
  const data = {
    trims: {
      eyebrow: 'Guide',
      title: 'How to trim media in DaVinci Resolve',
      text: 'Step by step: duplicate the project, trim the media with Media Management, and export a reference video with burned-in timecode.',
      link: 'https://teletype.in/@collblock/short-guide-trims_3'
    },
    sources: {
      eyebrow: 'Option',
      title: 'All source media + project',
      text: 'Send the full source media folder and the project file. You can hand over a drive, send it by courier, or upload everything to cloud storage.'
    },
    montage: {
      eyebrow: 'Option',
      title: 'Flattened edit',
      text: 'Export the locked sequence as one flattened file, without overlapping clips or handles. This works if you don’t need to send the individual source clips.',
      status: 'Guide coming soon'
    }
  };

  const buttons = [...document.querySelectorAll('.prep-option[data-material]')];
  const panel = document.getElementById('material-detail');
  if (!buttons.length || !panel) return;

  const eyebrow = document.getElementById('material-eyebrow');
  const title = document.getElementById('material-title');
  const text = document.getElementById('material-text');
  const link = document.getElementById('material-link');
  const status = document.getElementById('material-status');

  function select(key) {
    const item = data[key];
    if (!item) return;

    eyebrow.textContent = item.eyebrow;
    title.textContent = item.title;
    text.textContent = item.text;

    if (item.link) {
      link.href = item.link;
      link.hidden = false;
    } else {
      link.removeAttribute('href');
      link.hidden = true;
    }

    if (item.status) {
      status.textContent = item.status;
      status.hidden = false;
    } else {
      status.textContent = '';
      status.hidden = true;
    }

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.material === key));
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset.material));
  }
})();
