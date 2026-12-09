const GEOLOGY_PALETTE = {
  sky: '#e0e9df', water: '#527a89', crust: '#be8e60', lower: '#975e4d',
  mantle: '#365c51', deep: '#27463e', slab: '#688795',
  light: '#fff1c4', melt: '#fac77c', fluid: '#b9e5ea',
};

function createGeologyScene(canvas, name) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const c = GEOLOGY_PALETTE;
  const width = 960;
  const height = 490;

  function path(points) {
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
  }

  function shape(points, fill) {
    path(points);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(points, colour, weight, opacity = 1, dash = []) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = colour;
    ctx.lineWidth = weight;
    ctx.setLineDash(dash);
    path(points);
    ctx.stroke();
    ctx.restore();
  }

  function bands(points, count, colour) {
    for (let i = 0; i < count; i += 1) {
      line(points.map(([x, y]) => [x, y + i * 13]), colour, 1.3, .43);
    }
  }

  function marker(x, y, radius, colour, strength) {
    ctx.save();
    ctx.globalAlpha = strength;
    ctx.strokeStyle = colour;
    ctx.fillStyle = colour;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }

  function strands(points, colour, strength) {
    line(points, c.deep, 10, strength * .75);
    line(points, colour, 4.3, strength, [12, 7]);
  }

  const scenes = {
    crust([outcrop, contact, zircon]) {
      ctx.fillStyle = c.sky;
      ctx.fillRect(0, 0, width, height);
      const surface = [[0, 202], [92, 186], [156, 143], [203, 162], [266, 102], [332, 139], [386, 91], [447, 121], [481, 94], [534, 128], [576, 102], [626, 136], [678, 122], [754, 168], [817, 148], [895, 194], [960, 183]];
      const root = [[0, 294], [143, 317], [289, 353], [417, 389], [541, 396], [701, 367], [842, 317], [960, 294]];
      const boundary = [[0, 254], [148, 264], [289, 293], [433, 313], [535, 315], [700, 292], [826, 264], [960, 246]];
      shape([...root, [width, height], [0, height]], c.mantle);
      shape([...boundary, ...root.slice().reverse()], c.lower);
      shape([...surface, ...boundary.slice().reverse()], c.crust);
      line(surface, '#795a43', 3.5, .86);
      bands([[0, 218], [165, 228], [299, 250], [442, 267], [526, 267], [665, 250], [819, 228], [960, 216]], 3, '#744d39');
      bands([[0, 307], [154, 330], [308, 374], [428, 404], [541, 413], [701, 385], [842, 332], [960, 307]], 5, '#173d33');
      shape([[419, 344], [449, 309], [427, 272], [454, 232], [506, 205], [496, 167], [538, 132], [558, 146], [552, 191], [584, 225], [546, 266], [554, 298], [524, 337], [477, 351]], '#ddae77');
      line([[552, 145], [548, 180], [558, 204]], '#f5c487', 4, .9);
      shape([[476, 253], [495, 237], [519, 245], [530, 270], [515, 283], [488, 277]], '#62433f');
      line([[485, 259], [507, 250], [520, 254]], '#d9a883', 2, .84);
      marker(534, 151, 30, '#fff5d8', outcrop);
      marker(505, 260, 39, c.light, contact);
      line([[506, 261], [572, 289], [646, 289]], c.light, 3, zircon, [6, 5]);
      ctx.save();
      ctx.globalAlpha = zircon;
      shape([[652, 270], [674, 239], [704, 239], [729, 267], [724, 303], [702, 332], [668, 324], [652, 302]], '#f4d198');
      shape([[672, 270], [684, 254], [700, 258], [711, 275], [706, 299], [694, 311], [677, 307], [669, 292]], '#a46a49');
      line([[684, 271], [698, 270], [702, 286], [688, 297], [678, 287], [684, 271]], '#efd2a0', 2.5);
      ctx.restore();
    },

    ridges([fault, rock, melt]) {
      ctx.fillStyle = c.water;
      ctx.fillRect(0, 0, width, height);
      const floor = [[0, 194], [111, 190], [155, 177], [232, 185], [273, 167], [311, 154], [369, 161], [409, 137], [445, 171], [486, 196], [531, 167], [583, 147], [625, 170], [691, 178], [717, 162], [772, 174], [815, 183], [903, 178], [960, 190]];
      const base = [[0, 228], [121, 222], [225, 213], [313, 205], [383, 209], [413, 161], [448, 199], [489, 228], [531, 201], [584, 183], [641, 208], [719, 197], [816, 216], [960, 224]];
      shape([...base, [width, height], [0, height]], c.mantle);
      shape([...floor, ...base.slice().reverse()], c.crust);
      line(floor, '#e7c491', 3, .85);
      line([[0, 41], [960, 41]], '#a4c7cf', 3, .65);
      bands([[0, 70], [151, 74], [286, 70], [449, 74], [601, 69], [788, 75], [960, 70]], 3, '#78a6b3');
      bands([[0, 277], [167, 275], [311, 262], [432, 284], [524, 308], [692, 274], [817, 270], [960, 278]], 8, c.deep);
      line([[369, 161], [410, 186], [437, 238], [469, 286]], '#1b3934', 5);
      line([[583, 147], [547, 203], [512, 259], [488, 304]], '#1b3934', 5);
      line([[369, 161], [410, 186], [437, 238], [469, 286]], c.light, 4, fault, [9, 6]);
      marker(402, 181, 29, c.light, fault);
      marker(455, 212, 27, c.light, rock);
      const trunk = [[465, 479], [474, 416], [483, 359], [479, 310], [501, 274], [486, 205]];
      strands(trunk, c.melt, .22 + melt * .78);
      strands([[485, 354], [445, 318], [430, 284], [439, 248]], '#f2af6d', melt * .95);
      strands([[480, 365], [520, 344], [549, 306], [540, 266]], '#f2af6d', melt * .9);
      marker(480, 310, 35, c.light, melt);
    },

    subduction([slab, water, melt]) {
      ctx.fillStyle = c.sky;
      ctx.fillRect(0, 0, width, height);
      const surface = [[0, 142], [120, 145], [237, 159], [323, 165], [391, 179], [429, 150], [484, 132], [548, 132], [601, 111], [654, 139], [729, 118], [785, 129], [851, 99], [910, 122], [960, 115]];
      shape([...surface, [width, height], [0, height]], c.mantle);
      shape([[0, 83], [480, 83], [480, 133], ...surface.slice(0, 7).reverse()], c.water);
      line([[0, 83], [480, 83]], '#a4c7cf', 3, .7);
      const slabTop = [[0, 142], [120, 145], [237, 159], [323, 165], [391, 179], [451, 215], [513, 253], [602, 313], [707, 379], [816, 444], [899, 490]];
      const slabBase = [[0, 229], [120, 232], [237, 247], [323, 258], [391, 275], [451, 303], [513, 342], [602, 404], [707, 474], [726, 490]];
      shape([...slabTop, ...slabBase.slice().reverse()], c.slab);
      line(slabTop, '#d1a175', 12);
      bands([[0, 179], [240, 193], [328, 207], [394, 223], [488, 280], [591, 345], [683, 407], [809, 483]], 3, '#456572');
      shape([...surface.slice(4), [960, 219], [811, 227], [669, 222], [559, 199], [471, 187]], c.crust);
      line(surface.slice(4), '#765746', 3, .85);
      line(slabTop, c.light, 3.5, slab * .85, [12, 8]);
      marker(474, 228, 28, c.light, slab);
      strands([[560, 284], [555, 257], [563, 241], [553, 211]], c.fluid, .24 + .76 * water);
      strands([[625, 329], [620, 308], [634, 274], [622, 239]], c.fluid, .24 + .76 * water);
      marker(607, 258, 25, c.fluid, water);
      strands([[730, 347], [721, 309], [724, 271], [706, 242], [710, 214]], c.melt, .24 + .76 * melt);
      strands([[722, 300], [752, 292], [775, 252], [783, 219]], c.melt, .18 + .82 * melt);
      marker(716, 276, 31, c.melt, melt);
    },
  };

  return (phase, staticView) => {
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const highlights = [0, 1, 2].map(step => staticView ? .68 : Math.max(0, 1 - Math.abs(step - phase)));
    scenes[name](highlights);
  };
}

function setupDiagramDialog(chapters) {
  const dialog = document.querySelector('#geology-dialog');
  const title = dialog.querySelector('h2');
  const figure = dialog.querySelector('figure');
  const canvas = figure.querySelector('canvas');
  const legend = figure.querySelector('.diagram-legend');
  const options = dialog.querySelector('.diagram-options');
  const cue = dialog.querySelector('.diagram-cue span');
  const detail = dialog.querySelector('.diagram-detail');
  let opener;

  chapters.forEach(chapter => {
    const trigger = chapter.figure.querySelector('.diagram-trigger');
    trigger.addEventListener('click', () => {
      opener = trigger;
      title.textContent = trigger.getAttribute('aria-label');
      figure.dataset.geology = chapter.figure.dataset.geology;
      const swatches = chapter.figure.querySelector('.diagram-legend').children;
      legend.replaceChildren(...Array.from(swatches, item => item.cloneNode(true)));
      const render = createGeologyScene(canvas, chapter.panel.dataset.panel);
      const choices = chapter.buttons.map(button => {
        const choice = document.createElement('button');
        choice.type = 'button';
        choice.textContent = button.textContent;
        return choice;
      });

      function select(index) {
        choices.forEach((choice, current) => {
          choice.setAttribute('aria-pressed', String(index === current));
        });
        const step = chapter.steps[index];
        cue.textContent = step.querySelector('.field-cue').textContent;
        detail.textContent = step.querySelector('.field-detail').textContent;
        render(index, false);
      }

      choices.forEach((choice, index) => choice.addEventListener('click', () => select(index)));
      options.replaceChildren(...choices);
      select(chapter.active);
      dialog.showModal();
      choices[chapter.active].focus({ preventScroll: true });
    });
  });

  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}

function setupGeology(panels) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let queued = false;

  const chapters = panels.map(panel => {
    const figure = panel.querySelector('.geology-figure');
    const steps = [...panel.querySelectorAll('.field-step')];
    const buttons = steps.map(step => step.querySelector('button'));
    const render = createGeologyScene(figure.querySelector('canvas'), panel.dataset.panel);
    return { panel, figure, steps, buttons, render, phase: null, active: null, manual: null };
  });

  function paint(chapter, phase) {
    const active = Math.round(phase);
    if (chapter.active !== active) {
      chapter.active = active;
      chapter.buttons.forEach((button, index) => {
        button.setAttribute('aria-pressed', String(index === active));
      });
      chapter.figure.querySelector('.diagram-observation').textContent = chapter.buttons[active].textContent;
    }
    if (chapter.phase !== phase || chapter.staticView !== motion.matches) {
      chapter.phase = phase;
      chapter.staticView = motion.matches;
      chapter.render(chapter.phase, motion.matches);
    }
  }

  function update() {
    queued = false;
    const chapter = chapters.find(item => !item.panel.hidden);
    if (!chapter || motion.matches) return;
    const visible = chapter.panel.getBoundingClientRect();
    if (visible.bottom < 0 || visible.top > window.innerHeight) return;
    if (chapter.manual && Math.abs(window.scrollY - chapter.manual.scroll) <= 64) return;
    chapter.manual = null;

    const centres = chapter.steps.map(step => {
      const { top, height } = step.getBoundingClientRect();
      return top + height * .45;
    });
    const figureEnd = chapter.figure.getBoundingClientRect().bottom;
    const onNarrowScreen = window.matchMedia('(max-width: 760px)').matches;
    const readingLine = onNarrowScreen
      ? Math.min(window.innerHeight - 70, Math.max(window.innerHeight * .58, figureEnd + 52))
      : window.innerHeight * .56;
    const next = centres.findIndex(centre => centre > readingLine);
    if (next < 0) paint(chapter, centres.length - 1);
    else if (next === 0) paint(chapter, 0);
    else paint(chapter, next - 1 + (readingLine - centres[next - 1]) / (centres[next] - centres[next - 1]));
  }

  function queueUpdate() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  chapters.forEach(chapter => {
    chapter.figure.hidden = false;
    chapter.panel.querySelector('.field-hint').hidden = motion.matches;
    chapter.buttons.forEach((button, index) => {
      const step = chapter.steps[index];
      button.hidden = false;
      step.querySelector('.field-step-title').hidden = true;
      step.querySelector('.field-cue').hidden = false;
      step.querySelector('.field-detail').hidden = true;
      button.addEventListener('click', () => {
        chapter.manual = { scroll: window.scrollY };
        paint(chapter, index);
      });
    });
    paint(chapter, 0);
  });
  setupDiagramDialog(chapters);

  window.addEventListener('resize', queueUpdate);
  window.addEventListener('scroll', queueUpdate, { passive: true });
  motion.addEventListener('change', () => {
    chapters.forEach(chapter => {
      chapter.panel.querySelector('.field-hint').hidden = motion.matches;
      paint(chapter, chapter.active);
    });
    queueUpdate();
  });
  document.querySelector('[data-tabs]').addEventListener('click', queueUpdate);
  document.querySelector('[data-tabs]').addEventListener('keydown', queueUpdate);
  queueUpdate();
}
