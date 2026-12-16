'use strict';

const svg = document.getElementById('logoCanvas');
const STORAGE_KEY = 'starLogoProjects_v2';
let selected = null;
let dragState = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function toggleMenu() {
  document.getElementById('navlinks')?.classList.toggle('open');
}

function showPage(name) {
  const page = document.getElementById(name);
  if (!page) return;
  document.querySelectorAll('.page').forEach(item => item.classList.remove('active'));
  page.classList.add('active');
  document.querySelectorAll('.navlinks [data-page]').forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
  });
  document.getElementById('navlinks')?.classList.remove('open');
  if (name === 'projects') renderProjects();
  if (name === 'editor') refreshLayers();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function makeId() {
  return 'item-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

function addElement(node, label) {
  node.dataset.id = makeId();
  node.dataset.label = label || 'Element';
  node.classList.add('design-element');
  svg.appendChild(node);
  selectElement(node);
}

function addText() {
  const value = prompt('Logotip uchun matn kiriting:', 'MY BRAND');
  if (value === null || !value.trim()) return;
  const group = document.createElementNS(svg.namespaceURI, 'g');
  const text = document.createElementNS(svg.namespaceURI, 'text');
  text.setAttribute('x', '350');
  text.setAttribute('y', '250');
  text.setAttribute('text-anchor', 'middle');
  text.setAttribute('font-size', '48');
  text.setAttribute('font-weight', 'bold');
  text.setAttribute('font-family', 'Arial');
  text.setAttribute('fill', document.getElementById('colorValue').value);
  text.textContent = value.trim();
  group.appendChild(text);
  addElement(group, value.trim().slice(0, 22));
}

function addShape(type) {
  const ns = svg.namespaceURI;
  const group = document.createElementNS(ns, 'g');
  const color = document.getElementById('colorValue').value;
  let shape;

  if (type === 'rect') {
    shape = document.createElementNS(ns, 'rect');
    setAttrs(shape, { x: 275, y: 175, width: 150, height: 150, rx: 12, fill: color });
  } else if (type === 'circle') {
    shape = document.createElementNS(ns, 'circle');
    setAttrs(shape, { cx: 350, cy: 250, r: 75, fill: color });
  } else if (type === 'triangle') {
    shape = document.createElementNS(ns, 'polygon');
    setAttrs(shape, { points: '350,155 445,330 255,330', fill: color });
  } else if (type === 'star') {
    shape = document.createElementNS(ns, 'polygon');
    setAttrs(shape, { points: '350,145 375,220 455,220 390,267 415,345 350,298 285,345 310,267 245,220 325,220', fill: color });
  } else if (type === 'line') {
    shape = document.createElementNS(ns, 'line');
    setAttrs(shape, { x1: 240, y1: 250, x2: 460, y2: 250, stroke: color, 'stroke-width': 10, 'stroke-linecap': 'round' });
  } else return;

  group.appendChild(shape);
  addElement(group, ({ rect: 'Kvadrat', circle: 'Doira', triangle: 'Uchburchak', star: 'Yulduz', line: 'Chiziq' })[type]);
}

function setAttrs(element, attrs) {
  Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, String(value)));
}

function getGraphic(element = selected) {
  return element?.querySelector('text,rect,circle,polygon,line,path,ellipse') || null;
}

function selectElement(element) {
  if (selected) selected.classList.remove('chosen');
  selected = element;
  if (selected) selected.classList.add('chosen');
  updateControls();
  refreshLayers();
}

function deselect() {
  if (selected) selected.classList.remove('chosen');
  selected = null;
  updateControls();
  refreshLayers();
}

function updateControls() {
  const graphic = getGraphic();
  const textInput = document.getElementById('textValue');
  const colorInput = document.getElementById('colorValue');
  const sizeInput = document.getElementById('sizeValue');
  const fontInput = document.getElementById('fontValue');

  if (!graphic) {
    textInput.value = '';
    return;
  }

  const isText = graphic.tagName.toLowerCase() === 'text';
  textInput.value = isText ? graphic.textContent : '';
  const color = graphic.getAttribute('fill') || graphic.getAttribute('stroke') || '#2864e8';

  if (/^#[0-9a-f]{6}$/i.test(color)) colorInput.value = color;
  sizeInput.value = graphic.getAttribute('font-size') || 48;

  if (isText && graphic.getAttribute('font-family')) {
    fontInput.value = graphic.getAttribute('font-family');
  }
}

function updateSelectedText() {
  const graphic = getGraphic();
  if (!graphic || graphic.tagName.toLowerCase() !== 'text') return;
  graphic.textContent = document.getElementById('textValue').value;
  selected.dataset.label = graphic.textContent.trim().slice(0, 22) || 'Matn';
  refreshLayers();
}

function updateColor() {
  const graphic = getGraphic();
  if (!graphic) return showToast('Avval elementni tanlang.');

  const color = document.getElementById('colorValue').value;

  if (graphic.hasAttribute('stroke') && !graphic.hasAttribute('fill')) {
    graphic.setAttribute('stroke', color);
  } else {
    graphic.setAttribute('fill', color);
  }
}

function updateSize() {
  const graphic = getGraphic();
  if (!graphic) return;

  const value = document.getElementById('sizeValue').value;

  if (graphic.tagName.toLowerCase() === 'text') {
    graphic.setAttribute('font-size', value);
  } else {
    const box = graphic.getBBox();
    if (!box.width || !box.height) return;

    const scale = Number(value) / 48;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;

    selected.dataset.scale = String(scale);
    selected.setAttribute('transform', `translate(${cx - cx * scale} ${cy - cy * scale}) scale(${scale})`);
  }
}

function updateFont() {
  const graphic = getGraphic();

  if (graphic?.tagName.toLowerCase() === 'text') {
    graphic.setAttribute('font-family', document.getElementById('fontValue').value);
  }
}

function deleteSelected() {
  if (!selected) return showToast('Avval elementni tanlang.');

  selected.remove();
  selected = null;
  updateControls();
  refreshLayers();
  showToast('Element o‘chirildi.');
}
