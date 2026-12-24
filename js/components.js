/* =============================================
   COOPER LAW - SHARED COMPONENTS
   Nav, Footer, and utilities
   ============================================= */

/* OFFICE ADDRESS: this is the only place it appears on the whole website.
   If you move, change the text between the quotes and every page updates.
   Indiana and Ohio advertising rules (Rule 7.2(c)) call for an office address. */
const OFFICE_ADDRESS = '9200 Shelbyville Road, #600, Louisville, KY 40222';

const navLogo = (base) => `<img src="${base}images/logo.svg" alt="Cooper Law" style="height:90px;width:auto;display:block;">`;

function getPageName() {
  const path = window.location.pathname;
  if (path.includes('young-adults')) return 'young-adults';
  if (path.includes('miller-trust')) return 'miller-trust';
  if (path.includes('estate-planning')) return 'estate-planning';
  if (path.includes('services')) return 'services';
  if (path.includes('emergency')) return 'emergency';
  if (path.includes('about')) return 'about';
  if (path.includes('blog')) return 'blog';
  if (path.includes('contact')) return 'contact';
  if (path.includes('medicaid-advisors')) return 'medicaid-advisors';
  if (path.includes('advisors')) return 'advisors';
  return 'home';
}

function renderNav() {
  const placeholder = document.getElementById('nav-placeholder');
  const base = (placeholder && placeholder.dataset.base) ? placeholder.dataset.base : '';
  const current = getPageName();
  const links = [
    { href: 'estate-planning.html', label: 'Estate Planning', key: 'estate-planning' },
    { href: 'services.html', label: 'Services', key: 'services', children: [
      { href: 'services.html', label: 'All Services', key: 'services' },
      { href: 'young-adults.html', label: 'Young Adults', key: 'young-adults' },
      { href: 'emergency.html', label: 'Emergency Estate Planning', key: 'emergency' },
      { href: 'miller-trust.html', label: 'Miller Trust', key: 'miller-trust' },
    ] },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'blog.html', label: 'Resources', key: 'blog' },
    { href: 'advisors.html', label: 'Partners', key: 'advisors', children: [
      { href: 'advisors.html', label: 'Financial Advisors & Agents', key: 'advisors' },
      { href: 'medicaid-advisors.html', label: 'Medicaid Advisers', key: 'medicaid-advisors' },
    ] },
    { href: 'contact.html', label: 'Contact', key: 'contact' },
  ];
  const isCurrent = (l) => l.key === current || (l.children && l.children.some(c => c.key === current));
  const navHTML = `
<nav class="site-nav" aria-label="Main">
  <div class="nav-inner">
    <a class="nav-logo" href="${base}index.html" aria-label="Cooper Law home">
      ${navLogo(base)}
    </a>
    <div class="nav-links">
      ${links.map(l => {
        if (l.children) {
          return `<div class="nav-item has-dropdown">
      <a href="${base}${l.href}" class="${isCurrent(l) ? 'active' : ''}">${l.label} <span class="nav-caret" aria-hidden="true">&#9662;</span></a>
      <div class="nav-dropdown">
        ${l.children.map(c => `<a href="${base}${c.href}" class="${c.key === current ? 'active' : ''}"${c.key === current ? ' aria-current="page"' : ''}>${c.label}</a>`).join('')}
      </div>
    </div>`;
        }
        return `<a href="${base}${l.href}" class="${isCurrent(l) ? 'active' : ''}">${l.label}</a>`;
      }).join('')}
    </div>
    <a href="${base}contact.html" class="nav-cta-btn">Get Started</a>
    <button class="nav-mobile-toggle" onclick="toggleMobileNav()" aria-label="Menu" aria-expanded="false" aria-controls="mobileMenu">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><rect y="3" width="22" height="2" rx="1" fill="#666"/><rect y="10" width="22" height="2" rx="1" fill="#666"/><rect y="17" width="22" height="2" rx="1" fill="#666"/></svg>
    </button>
  </div>
  <div class="nav-mobile-menu" id="mobileMenu">
    ${links.map(l => {
      let html = `<a href="${base}${l.href}" class="${isCurrent(l) ? 'active' : ''}">${l.label}</a>`;
      if (l.children) {
        html += l.children.filter(c => c.href !== l.href).map(c => `<a href="${base}${c.href}" class="mobile-sub ${c.key === current ? 'active' : ''}"${c.key === current ? ' aria-current="page"' : ''}>${c.label}</a>`).join('');
      }
      return html;
    }).join('')}
    <a href="${base}contact.html" class="btn btn-rose" style="margin:8px 0">Get Started</a>
  </div>
</nav>`;
  placeholder.innerHTML = navHTML;
}

function renderFooter() {
  const navPh = document.getElementById('nav-placeholder');
  const base = (navPh && navPh.dataset.base) ? navPh.dataset.base : '';
  const cities = [
    { href: 'louisville-estate-planning.html', label: 'Louisville' },
    { href: 'lexington-estate-planning.html', label: 'Lexington' },
    { href: 'bowling-green-estate-planning.html', label: 'Bowling Green' },
    { href: 'indianapolis-estate-planning.html', label: 'Indianapolis' },
    { href: 'cincinnati-estate-planning.html', label: 'Cincinnati' },
  ];
  const footerHTML = `
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-left">
      <div>
        <div class="footer-logo-name">Cooper Law, LLC</div>
        <div class="footer-details">
          <a href="tel:5027541351">502-754-1351</a> &bull;
          <a href="mailto:allison@cooperlawky.com">allison@cooperlawky.com</a>
        </div>
        <a href="https://www.bbb.org/us/ky/louisville/profile/estate-planning-attorneys/cooper-law-llc-0402-235922367/#sealclick" target="_blank" rel="nofollow" style="display:inline-block;margin-top:14px"><img src="https://seal-louisville.bbb.org/seals/blue-seal-293-61-bbb-235922367.png" style="border:0;max-width:100%;height:auto;" alt="Cooper Law LLC BBB Business Review, accredited since 2026"></a>
      </div>
    </div>
    <div class="footer-right">
      &copy; 2026 Cooper Law, LLC<br>
      Licensed in Kentucky &bull; Indiana &bull; Ohio<br>
      <a href="${base}advisors.html" style="display:inline-block;padding:4px 0">For Financial Advisors &amp; Agents</a><br>
      <a href="${base}medicaid-advisors.html" style="display:inline-block;padding:4px 0">For Medicaid Advisers</a><br>
      <a href="${base}privacy.html">Privacy Policy</a> &bull; <a href="${base}terms.html">Terms of Use</a> &bull; <a href="${base}accessibility.html">Accessibility</a> &bull; <a href="mailto:allison@cooperlawky.com?subject=Website%20Accessibility%20Issue">Report an issue</a>
    </div>
  </div>
  <div style="border-top:1px solid var(--border);margin-top:16px;padding-top:14px;max-width:var(--max-w);margin-left:auto;margin-right:auto">
    <p style="font-size:11px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;color:var(--light);margin:0 0 6px">Estate planning service areas</p>
    <p class="footer-areas" style="font-size:12px;color:var(--mid);margin:0;line-height:2.2">
      ${cities.map(c => `<a href="${base}${c.href}" style="color:var(--mid)">${c.label}</a>`).join(' &bull; ')} &bull; serving families across Kentucky, Indiana &amp; Ohio
    </p>
  </div>
  <div style="border-top:1px solid var(--border);margin-top:16px;padding-top:14px;max-width:var(--max-w);margin-left:auto;margin-right:auto">
    <p style="font-size:10px;color:var(--light);line-height:1.7;margin:0;text-align:center">
      <strong style="color:var(--light)">Attorney Advertising.</strong> This website is for informational purposes only and does not constitute legal advice. The information contained on this site does not create an attorney-client relationship. Cooper Law, LLC is licensed to practice law in Kentucky, Indiana, and Ohio only. Do not act or refrain from acting based on anything you read on this site without seeking qualified legal counsel. Past results do not guarantee similar outcomes. Responsible for this content: Allison Cooper, Cooper Law, LLC, ${OFFICE_ADDRESS}.
    </p>
  </div>
</footer>`;
  document.getElementById('footer-placeholder').innerHTML = footerHTML;
}

function toggleMobileNav() {
  const menu = document.getElementById('mobileMenu');
  const open = menu.style.display !== 'flex';
  menu.style.display = open ? 'flex' : 'none';
  document.querySelector('.nav-mobile-toggle').setAttribute('aria-expanded', String(open));
}

// Form handling via Formspree
function setupForm(formId, successId, endpoint) {
  const form = document.getElementById(formId);
  if (!form) return;
  // Spoken status for screen readers
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.className = 'form-status';
  form.appendChild(status);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    status.textContent = '';
    btn.disabled = true;
    try {
      const data = new FormData(form);
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        form.style.display = 'none';
        const success = document.getElementById(successId);
        success.style.display = 'block';
        success.setAttribute('tabindex', '-1');
        success.focus();
      } else {
        btn.textContent = originalText;
        status.textContent = 'That didn\u2019t go through. Please try again, or email allison@cooperlawky.com.';
        btn.disabled = false;
      }
    } catch {
      btn.textContent = originalText;
        status.textContent = 'That didn\u2019t go through. Please try again, or email allison@cooperlawky.com.';
      btn.disabled = false;
    }
  });
}

// Mobile nav style
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
  .nav-links { align-items: center; }
  .nav-item { position: relative; display: flex; align-items: center; }
  .nav-item.has-dropdown > a { display: inline-flex; align-items: center; }
  .nav-caret { font-size: 9px; margin-left: 4px; line-height: 1; }
  /* invisible bridge so the menu doesn't close in the gap */
  .nav-item.has-dropdown::after {
    content: ''; position: absolute; top: 100%; left: 0; right: 0; height: 12px;
  }
  .nav-dropdown {
    position: absolute; top: calc(100% + 10px); left: 50%; transform: translateX(-50%) translateY(4px);
    background: #fff; border: 1px solid var(--border-light); border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.10); padding: 8px; min-width: 220px;
    display: flex; flex-direction: column; gap: 2px;
    opacity: 0; visibility: hidden; transition: opacity .16s ease, transform .16s ease, visibility .16s; z-index: 200;
  }
  .nav-item.has-dropdown:hover .nav-dropdown,
  .nav-item.has-dropdown:focus-within .nav-dropdown {
    opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0);
  }
  .nav-item.has-dropdown.closed .nav-dropdown { opacity: 0; visibility: hidden; }
  .form-status { font-size: 14px; color: #A3241B; font-weight: 500; margin-top: 10px; }
  .nav-dropdown a {
    font-size: 13px; color: var(--mid); padding: 9px 14px; border-radius: 7px; white-space: nowrap; transition: background .12s, color .12s;
  }
  .nav-dropdown a:hover, .nav-dropdown a.active { color: var(--rose-text); background: var(--rose-light); }

  .nav-mobile-menu {
    flex-direction: column; padding: 16px 24px 20px;
    border-top: 1px solid var(--border-light);
    background: #fff;
  }
  .nav-mobile-menu a {
    padding: 10px 0; font-size: 15px; color: var(--mid);
    border-bottom: 1px solid var(--border-light);
  }
  .nav-mobile-menu a.btn { color: #fff; text-align: center; }
  .nav-mobile-menu a.active { color: var(--rose-text); }
  .nav-mobile-menu a.mobile-sub {
    padding-left: 16px; font-size: 14px; color: var(--light);
  }
`;
document.head.appendChild(mobileStyle);

// Skip-to-content link for screen reader and keyboard users
// Inserts a hidden-until-focused link as the first element in <body>
function injectSkipLink() {
  // Avoid duplicate injection
  if (document.getElementById('skip-to-content-link')) return;

  const skipLink = document.createElement('a');
  skipLink.id = 'skip-to-content-link';
  skipLink.href = '#main-content';
  skipLink.textContent = 'Skip to main content';
  skipLink.style.cssText = 'position:absolute;left:-9999px;top:0;z-index:9999;padding:12px 18px;background:var(--rose-text);color:#fff;text-decoration:none;font-family:var(--sans);font-size:14px;font-weight:500;border-radius:0 0 8px 0;';
  skipLink.addEventListener('focus', () => {
    skipLink.style.left = '0';
  });
  skipLink.addEventListener('blur', () => {
    skipLink.style.left = '-9999px';
  });
  document.body.insertBefore(skipLink, document.body.firstChild);

  // Ensure there's a #main-content target - find the first <main> or first major content section
  if (!document.getElementById('main-content')) {
    const target = document.querySelector('main') ||
                   document.querySelector('section') ||
                   document.querySelector('.post-hero') ||
                   document.querySelector('.book-hero') ||
                   document.querySelector('.calc-hero') ||
                   document.querySelector('.hero');
    if (target) {
      target.id = 'main-content';
      target.setAttribute('tabindex', '-1');
    }
  }
}

// Escape closes an open menu
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const menu = document.getElementById('mobileMenu');
  if (menu && menu.style.display === 'flex') {
    toggleMobileNav();
    document.querySelector('.nav-mobile-toggle').focus();
  }
  const item = document.activeElement && document.activeElement.closest('.has-dropdown');
  const top = item && item.querySelector(':scope > a');
  document.querySelectorAll('.has-dropdown').forEach(d => d.classList.add('closed'));
  if (top) top.focus();
});
document.addEventListener('focusin', (e) => {
  document.querySelectorAll('.has-dropdown.closed').forEach(d => { if (!d.contains(e.target)) d.classList.remove('closed'); });
});
document.addEventListener('mouseover', (e) => {
  if (!e.target.closest('.has-dropdown')) document.querySelectorAll('.has-dropdown.closed').forEach(d => d.classList.remove('closed'));
});

// Init
document.addEventListener('DOMContentLoaded', () => {
  injectSkipLink();
  renderNav();
  renderFooter();
});
