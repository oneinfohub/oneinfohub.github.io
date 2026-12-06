'use strict';

// Mobile Menu
const wbBtn = document.querySelector('.w-burger');
const wbDrawer = document.querySelector('#w-drawer');
if (wbBtn && wbDrawer) {
  const closeW = () => {
    wbDrawer.classList.remove('open');
    wbDrawer.setAttribute('hidden', '');
    wbBtn.setAttribute('aria-expanded', 'false');
    wbBtn.setAttribute('aria-label', 'Open menu');
  };
  const openW = () => {
    wbDrawer.removeAttribute('hidden');
    wbDrawer.classList.add('open');
    wbBtn.setAttribute('aria-expanded', 'true');
    wbBtn.setAttribute('aria-label', 'Close menu');
  };
  wbBtn.addEventListener('click', () => (wbDrawer.classList.contains('open') ? closeW() : openW()));
  wbDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeW));
}

// Track Switcher
document.querySelectorAll('.sw-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.pane;
    document.querySelectorAll('.sw-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.sw-pane').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`#${id}`)?.classList.add('active');
  });
});

// Age & Benefit Calculator
document.querySelector('#wb-calc')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const dob = document.querySelector('#wb-dob').value;
  const tier = document.querySelector('#wb-tier').value;
  const out = document.querySelector('#wb-out');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob) || dob > '2027-01-01') {
    out.textContent = 'Enter a valid Date of Birth on or before 1 January 2027.';
    return;
  }
  const [y, m, d] = dob.split('-').map(Number);
  const age = 2027 - y - (m > 1 || d > 1 ? 1 : 0);
  if (age < 21 || age > 45) {
    out.textContent = `Completed age on 1 Jan 2027: ${age} years. Falls outside the 21-45 limit.`;
    return;
  }
  const rate = tier === '2000' ? 'Rs. 2,000/month (Rs. 1,20,000 max in 5 yrs)' : 'Rs. 1,500/month (Rs. 90,000 max in 5 yrs)';
  out.textContent = `Age on 1 Jan 2027: ${age} completed years (Eligible). Notified slab: ${rate}.`;
});

// FAQ Search
document.querySelector('#wb-faq-in')?.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  let c = 0;
  document.querySelectorAll('.faq-item').forEach((item) => {
    const ok = item.textContent.toLowerCase().includes(q);
    item.hidden = !ok;
    if (ok) c++;
  });
  const el = document.querySelector('#wb-faq-cnt');
  if (el) el.textContent = c ? `${c} question(s) shown` : 'No matching questions.';
});
