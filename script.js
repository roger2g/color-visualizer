const input = document.getElementById('colorInput');
const display = document.getElementById('colorDisplay');
const badge = document.getElementById('statusBadge');
const computedText = document.getElementById('computedRgb');
const pasteBtn = document.getElementById('pasteBtn');

function detectFormat(str) {
  const s = str.trim().toLowerCase();
  if (s.startsWith('#') || /^[0-9a-f]{3}$|^[0-9a-f]{4}$|^[0-9a-f]{6}$|^[0-9a-f]{8}$/.test(s)) return 'HEX';
  if (s.startsWith('rgba')) return 'RGBA';
  if (s.startsWith('rgb')) return 'RGB';
  if (s.startsWith('hsla')) return 'HSLA';
  if (s.startsWith('hsl')) return 'HSL';
  if (s.startsWith('oklch')) return 'OKLCH';
  if (s.startsWith('oklab')) return 'OKLAB';
  if (s.startsWith('lch')) return 'LCH';
  if (s.startsWith('lab')) return 'LAB';
  if (s.startsWith('color(')) return 'COLOR()';
  return 'CSS Nomeado';
}

function normalizeHex(raw) {
  const clean = raw.trim();
  // Se o usuário colar um HEX sem a cerquilha (ex: "ff5733")
  if (/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{4}$|^[0-9a-fA-F]{6}$|^[0-9a-fA-F]{8}$/.test(clean)) {
    return '#' + clean;
  }
  return clean;
}

function updateColor(rawValue) {
  const value = normalizeHex(rawValue);

  if (!value) {
    display.style.backgroundColor = 'transparent';
    badge.textContent = 'Aguardando cor';
    badge.classList.remove('error');
    computedText.textContent = '';
    return;
  }

  // Usa o próprio motor CSS do navegador para validar qualquer sintaxe moderna
  if (CSS.supports('color', value)) {
    display.style.backgroundColor = value;
    const format = detectFormat(value);
    badge.textContent = `${format} válido`;
    badge.classList.remove('error');

    // Lê a cor real renderizada pelo navegador
    const computed = getComputedStyle(display).backgroundColor;
    computedText.textContent = computed;
  } else {
    badge.textContent = 'Formato inválido';
    badge.classList.add('error');
    computedText.textContent = '';
  }
}

// Atualiza ao digitar ou colar
input.addEventListener('input', (e) => updateColor(e.target.value));

// Botão rápido para colar direto do clipboard
pasteBtn.addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    input.value = text.trim();
    updateColor(input.value);
    input.focus();
  } catch {
    input.focus();
    alert('Use Ctrl+V (ou Cmd+V) dentro do campo de texto para colar.');
  }
});

// Inicializa com o valor padrão
updateColor(input.value);
