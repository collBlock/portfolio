'use strict';
(() => {
  const data = {
    trims: {
      eyebrow: 'Гайд',
      title: 'Как сделать тримы в DaVinci Resolve',
      text: 'Пошаговая инструкция: подготовка копии проекта, сборка тримов через Media Management и вывод референсного видео с таймкодами.',
      link: 'https://teletype.in/@collblock/short-guide-trims_3'
    },
    sources: {
      eyebrow: 'Вариант',
      title: 'Все исходники + проект',
      text: 'Вся папка с исходниками и файл проекта. Можно передать на диске при личной встрече или курьером, либо загрузить на облачный диск — как удобнее.'
    },
    montage: {
      eyebrow: 'Вариант',
      title: 'Монтаж в прорезе',
      text: 'Одна секвенция одним файлом: монтаж в прорезе без нахлёстов и запаса. Подойдёт, если не нужно отдавать отдельные исходники.',
      status: 'Статья готовится'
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
