// Global state for animations
let isAnimationRunning = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set initial states
    updateFlexbox();
    updateGrid();
    updateMedia();
    updateTransform();
    updateTypography();
});

// === FLEXBOX FUNCTIONS ===
function updateFlexbox() {
    const flexDemo = document.getElementById('flexbox-demo');
    const direction = document.getElementById('flex-direction').value;
    const wrap = document.getElementById('flex-wrap').value;
    const justify = document.getElementById('justify-content').value;
    const align = document.getElementById('align-items').value;
    const gap = document.getElementById('flex-gap').value;
    
    // Update display value
    document.getElementById('gap-value').textContent = gap;
    
    // Apply styles
    flexDemo.style.display = 'flex';
    flexDemo.style.flexDirection = direction;
    flexDemo.style.flexWrap = wrap;
    flexDemo.style.justifyContent = justify;
    flexDemo.style.alignItems = align;
    flexDemo.style.gap = gap + 'px';
    
    // Update CSS code display
    updateFlexboxCSS();
}

function updateFlexboxOrder(index, value) {
    const items = document.querySelectorAll('#flexbox-demo .demo-item');
    if (items[index]) {
        items[index].style.order = value;
        items[index].querySelector('.order-indicator').textContent = `(${value})`;
    }
    updateFlexboxCSS();
}

function updateFlexboxCSS() {
    const direction = document.getElementById('flex-direction').value;
    const wrap = document.getElementById('flex-wrap').value;
    const justify = document.getElementById('justify-content').value;
    const align = document.getElementById('align-items').value;
    const gap = document.getElementById('flex-gap').value;
    
    const css = `.container {
  display: flex;
  flex-direction: ${direction};
  justify-content: ${justify};
  align-items: ${align};
  gap: ${gap}px;
  flex-wrap: ${wrap};
}`;
    
    document.getElementById('flexbox-css').textContent = css;
}

function resetFlexbox() {
    document.getElementById('flex-direction').value = 'row';
    document.getElementById('flex-wrap').value = 'nowrap';
    document.getElementById('justify-content').value = 'center';
    document.getElementById('align-items').value = 'center';
    document.getElementById('flex-gap').value = '16';
    
    // Reset order inputs
    const orderInputs = document.querySelectorAll('.order-input');
    orderInputs.forEach((input, index) => {
        input.value = index + 1;
    });
    
    // Reset item orders
    const items = document.querySelectorAll('#flexbox-demo .demo-item');
    items.forEach((item, index) => {
        item.style.order = index + 1;
        item.querySelector('.order-indicator').textContent = `(${index + 1})`;
    });
    
    updateFlexbox();
}

// === GRID FUNCTIONS ===
function updateGrid() {
    const gridDemo = document.getElementById('grid-demo');
    const cols = document.getElementById('grid-cols').value;
    const rows = document.getElementById('grid-rows').value;
    const colGap = document.getElementById('grid-col-gap').value;
    const rowGap = document.getElementById('grid-row-gap').value;
    const autoFlow = document.getElementById('grid-auto-flow').value;
    
    // Update display values
    document.getElementById('cols-value').textContent = cols;
    document.getElementById('rows-value').textContent = rows;
    document.getElementById('col-gap-value').textContent = colGap;
    document.getElementById('row-gap-value').textContent = rowGap;
    
    // Apply styles
    gridDemo.style.display = 'grid';
    gridDemo.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    gridDemo.style.gridTemplateRows = `repeat(${rows}, minmax(80px, auto))`;
    gridDemo.style.columnGap = colGap + 'px';
    gridDemo.style.rowGap = rowGap + 'px';
    gridDemo.style.gridAutoFlow = autoFlow;
    
    // Update grid items
    updateGridItems(parseInt(cols), parseInt(rows));
    
    // Update CSS code display
    updateGridCSS();
}

function updateGridItems(cols, rows) {
    const gridDemo = document.getElementById('grid-demo');
    const totalItems = cols * rows;
    
    // Clear existing items
    gridDemo.innerHTML = '';
    
    // Create new items
    for (let i = 1; i <= totalItems; i++) {
        const item = document.createElement('div');
        item.className = 'demo-item demo-item-emerald';
        item.textContent = `Celda ${i}`;
        gridDemo.appendChild(item);
    }
}

function updateGridCSS() {
    const cols = document.getElementById('grid-cols').value;
    const rows = document.getElementById('grid-rows').value;
    const colGap = document.getElementById('grid-col-gap').value;
    const rowGap = document.getElementById('grid-row-gap').value;
    const autoFlow = document.getElementById('grid-auto-flow').value;
    
    const css = `.grid {
  display: grid;
  grid-template-columns: repeat(${cols}, 1fr);
  grid-template-rows: repeat(${rows}, minmax(80px, auto));
  column-gap: ${colGap}px;
  row-gap: ${rowGap}px;
  grid-auto-flow: ${autoFlow};
}`;
    
    document.getElementById('grid-css').textContent = css;
}

function setGridPreset(preset) {
    if (preset === 'header') {
        document.getElementById('grid-cols').value = '2';
        document.getElementById('grid-rows').value = '3';
    } else if (preset === 'sidebar') {
        document.getElementById('grid-cols').value = '4';
        document.getElementById('grid-rows').value = '2';
    } else if (preset === 'gallery') {
        document.getElementById('grid-cols').value = '5';
        document.getElementById('grid-rows').value = '3';
    }
    updateGrid();
}

function resetGrid() {
    document.getElementById('grid-cols').value = '3';
    document.getElementById('grid-rows').value = '2';
    document.getElementById('grid-col-gap').value = '12';
    document.getElementById('grid-row-gap').value = '12';
    document.getElementById('grid-auto-flow').value = 'row';
    updateGrid();
}

// === MEDIA QUERIES FUNCTIONS ===
function updateMedia() {
    const viewport = document.getElementById('viewport-width').value;
    const containerWidth = document.getElementById('container-width').value;
    
    // Update display values
    document.getElementById('viewport-value').textContent = viewport;
    document.getElementById('container-value').textContent = containerWidth;
    document.getElementById('viewport-header').textContent = `Viewport: ${viewport}px`;
    
    // Update container simulation
    const containerSim = document.getElementById('container-sim');
    const containerDemo = document.getElementById('container-demo');
    const responsiveCards = document.getElementById('responsive-cards');
    
    containerSim.style.width = Math.min(viewport, containerWidth) + 'px';
    
    // Update container demo class based on width
    containerDemo.className = 'demo-item';
    if (containerWidth < 400) {
        containerDemo.className += ' demo-item-rose';
        document.getElementById('container-status').textContent = 'Estrecho (<400px)';
    } else if (containerWidth < 700) {
        containerDemo.className += ' demo-item-amber';
        document.getElementById('container-status').textContent = 'Medio (400–699px)';
    } else {
        containerDemo.className += ' demo-item-lime';
        document.getElementById('container-status').textContent = 'Amplio (≥700px)';
    }
    
    // Update responsive grid
    let gridColumns = '1fr';
    if (viewport >= 640 && viewport < 1024) {
        gridColumns = '1fr 1fr';
    } else if (viewport >= 1024) {
        gridColumns = '1fr 1fr 1fr';
    }
    responsiveCards.style.gridTemplateColumns = gridColumns;
}

function resetMedia() {
    document.getElementById('viewport-width').value = '900';
    document.getElementById('container-width').value = '480';
    updateMedia();
}

// === TRANSFORM FUNCTIONS ===
function updateTransform() {
    const transformBox = document.getElementById('transform-box');
    const rotate = document.getElementById('rotate').value;
    const scale = parseFloat(document.getElementById('scale').value);
    const skewX = document.getElementById('skewX').value;
    const skewY = document.getElementById('skewY').value;
    const translateX = document.getElementById('translateX').value;
    const translateY = document.getElementById('translateY').value;
    const duration = document.getElementById('duration').value;
    const easing = document.getElementById('easing').value;
    
    // Update display values
    document.getElementById('rotate-value').textContent = rotate;
    document.getElementById('scale-value').textContent = scale.toFixed(2);
    document.getElementById('skewX-value').textContent = skewX;
    document.getElementById('skewY-value').textContent = skewY;
    document.getElementById('translateX-value').textContent = translateX;
    document.getElementById('translateY-value').textContent = translateY;
    document.getElementById('duration-value').textContent = duration;
    
    // Apply transform
    const transform = `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale}) skew(${skewX}deg, ${skewY}deg)`;
    transformBox.style.transform = transform;
    transformBox.style.transition = `transform ${duration}ms ${easing}`;
    
    // Update CSS code
    updateTransformCSS();
}

function updateTransformCSS() {
    const rotate = document.getElementById('rotate').value;
    const scale = parseFloat(document.getElementById('scale').value);
    const skewX = document.getElementById('skewX').value;
    const skewY = document.getElementById('skewY').value;
    const translateX = document.getElementById('translateX').value;
    const translateY = document.getElementById('translateY').value;
    const duration = document.getElementById('duration').value;
    const easing = document.getElementById('easing').value;
    
    const css = `.box {
  transform: translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale}) skew(${skewX}deg, ${skewY}deg);
  transition: transform ${duration}ms ${easing};
}

@keyframes wiggle {
  0%, 100% { transform: translate(0,0) rotate(0) scale(1) skew(0,0); }
  25% { transform: translate(8px,-6px) rotate(5deg) scale(1.05) skew(2deg,0); }
  50% { transform: translate(-6px,8px) rotate(-5deg) scale(0.95) skew(0,2deg); }
  75% { transform: translate(4px,4px) rotate(2deg) scale(1.02) skew(-1deg,0); }
}
.box.animated { animation: wiggle 1.2s ease-in-out infinite; }`;
    
    document.getElementById('transform-css').textContent = css;
}

function toggleAnimation() {
    const transformBox = document.getElementById('transform-box');
    const animBtn = document.getElementById('anim-btn');
    
    isAnimationRunning = !isAnimationRunning;
    
    if (isAnimationRunning) {
        transformBox.classList.add('animated');
        animBtn.textContent = '🛑 Detener animación';
        animBtn.className = 'btn btn-secondary';
    } else {
        transformBox.classList.remove('animated');
        animBtn.textContent = '🎬 Reproducir animación';
        animBtn.className = 'btn btn-primary';
    }
}

function resetTransform() {
    document.getElementById('rotate').value = '0';
    document.getElementById('scale').value = '1';
    document.getElementById('skewX').value = '0';
    document.getElementById('skewY').value = '0';
    document.getElementById('translateX').value = '0';
    document.getElementById('translateY').value = '0';
    document.getElementById('duration').value = '300';
    document.getElementById('easing').value = 'ease-in-out';
    
    // Stop animation
    if (isAnimationRunning) {
        toggleAnimation();
    }
    
    updateTransform();
}

// === TYPOGRAPHY FUNCTIONS ===
function updateTypography() {
    const vw = document.getElementById('typo-viewport').value;
    const min = document.getElementById('typo-min').value;
    const pref = document.getElementById('typo-pref').value;
    const max = document.getElementById('typo-max').value;
    
    // Update display values
    document.getElementById('typo-viewport-value').textContent = vw;
    document.getElementById('typo-min-value').textContent = min;
    document.getElementById('typo-pref-value').textContent = pref;
    document.getElementById('typo-max-value').textContent = max;
    document.getElementById('typo-viewport-header').textContent = `Viewport simulado: ${vw}px`;
    
    // Update container width
    const typoContent = document.getElementById('typo-content');
    typoContent.style.width = Math.min(vw, 800) + 'px';
    
    // Update typography
    const clamp = `clamp(${min}px, ${pref}px + 2vw, ${max}px)`;
    const calc = `calc(${min}px + ((${max} - ${min}) * ((100vw - 320px) / (1600 - 320))))`;
    
    document.getElementById('typo-title').style.fontSize = clamp;
    document.getElementById('typo-paragraph').style.fontSize = calc;
    
    // Update responsive grid
    const typoCards = document.getElementById('typo-cards');
    let gridColumns = '1fr';
    if (vw >= 640 && vw < 1024) {
        gridColumns = '1fr 1fr';
    } else if (vw >= 1024) {
        gridColumns = '1fr 1fr 1fr';
    }
    typoCards.style.gridTemplateColumns = gridColumns;
    
    // Update CSS code
    updateTypographyCSS();
}

function updateTypographyCSS() {
    const min = document.getElementById('typo-min').value;
    const pref = document.getElementById('typo-pref').value;
    const max = document.getElementById('typo-max').value;
    
    const css = `:root {
  --fluid-text: clamp(${min}px, ${pref}px + 2vw, ${max}px);
}

h1 { 
  font-size: var(--fluid-text); 
}

/* Fórmula alternativa */
p { 
  font-size: calc(${min}px + ((${max} - ${min}) * ((100vw - 320px) / (1600 - 320)))); 
}`;
    
    document.getElementById('typography-css').textContent = css;
}

function resetTypography() {
    document.getElementById('typo-viewport').value = '900';
    document.getElementById('typo-min').value = '16';
    document.getElementById('typo-pref').value = '22';
    document.getElementById('typo-max').value = '36';
    updateTypography();
}

// === UTILITY FUNCTIONS ===
function toggleCode(codeId) {
    const codeContent = document.getElementById(codeId);
    const toggle = codeContent.previousElementSibling;
    const arrow = toggle.querySelector('.code-arrow');
    const badge = toggle.querySelector('.code-badge');
    
    if (codeContent.style.display === 'none') {
        codeContent.style.display = 'block';
        arrow.classList.add('open');
        badge.textContent = 'ocultar';
    } else {
        codeContent.style.display = 'none';
        arrow.classList.remove('open');
        badge.textContent = 'mostrar';
    }
}