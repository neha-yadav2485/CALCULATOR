const disp = document.getElementById('disp');
const expr = document.getElementById('expr');
 
let current = '0';
let expression = '';
let justCalculated = false;
 
/* ── Flash animation on display ── */
function flash() {
  disp.classList.remove('pop');
  void disp.offsetWidth; // force reflow
  disp.classList.add('pop');
  setTimeout(() => disp.classList.remove('pop'), 100);
}
 
/* ── Format numbers with commas ── */
function fmt(val) {
  if (val === 'Error' || val.endsWith('.')) return val;
  const n = parseFloat(val);
  if (isNaN(n)) return val;
  if (val.includes('.')) {
    return n.toLocaleString('en-US', { maximumFractionDigits: 8 });
  }
  return n.toLocaleString('en-US');
}
 
/* ── Digit input ── */
function num(v) {
  if (justCalculated) {
    current = v;
    expression = '';
    justCalculated = false;
  } else {
    current = current === '0' ? v : current + v;
  }
  disp.textContent = fmt(current);
  flash();
}
 
/* ── Decimal point ── */
function dot() {
  if (justCalculated) {
    current = '0.';
    expression = '';
    justCalculated = false;
  } else if (!current.includes('.')) {
    current += '.';
  }
  disp.textContent = current;
  flash();
}
 
/* ── Operator ── */
function op(o) {
  justCalculated = false;
  expression = fmt(current) + ' ' + o;
  expr.textContent = expression;
  current = '0';
}
 
/* ── Equals ── */
function eq() {
  if (!expression) return;
 
  const parts = expression.trim().split(' ');
  const a = parseFloat(parts[0].replace(/,/g, ''));
  const operator = parts[1];
  const b = parseFloat(current);
 
  let result;
  if (operator === '+')      result = a + b;
  else if (operator === '−') result = a - b;
  else if (operator === '×') result = a * b;
  else if (operator === '÷') result = b !== 0 ? a / b : 'Error';
 
  expr.textContent = expression + ' ' + fmt(current) + ' =';
 
  if (result === 'Error') {
    current = 'Error';
    disp.textContent = 'Error';
  } else {
    // Clamp floating-point noise
    current = String(+result.toFixed(10));
    disp.textContent = fmt(current);
  }
 
  justCalculated = true;
  flash();
}
 
/* ── All Clear ── */
function ac() {
  current = '0';
  expression = '';
  justCalculated = false;
  disp.textContent = '0';
  expr.textContent = '';
  flash();
}
 
/* ── Backspace ── */
function del() {
  if (justCalculated) return;
  current = current.length > 1 ? current.slice(0, -1) : '0';
  disp.textContent = fmt(current);
  flash();
}
 
/* ── Percentage ── */
function pct() {
  current = String(parseFloat(current) / 100);
  disp.textContent = fmt(current);
  flash();
}
 
/* ── Keyboard support ── */
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') num(e.key);
  else if (e.key === '.')           dot();
  else if (e.key === '+')           op('+');
  else if (e.key === '-')           op('−');
  else if (e.key === '*')           op('×');
  else if (e.key === '/')           { e.preventDefault(); op('÷'); }
  else if (e.key === 'Enter' || e.key === '=') eq();
  else if (e.key === 'Backspace')   del();
  else if (e.key === 'Escape')      ac();
  else if (e.key === '%')           pct();
});