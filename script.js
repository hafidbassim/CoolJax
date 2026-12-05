'use strict';

const menu=document.querySelector('.menu'),mobileNav=document.getElementById('mobile-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');mobileNav.hidden=true}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';mobileNav.hidden=open;menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation')});mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('w').value=a.dataset.service}));
const themeButton=document.querySelector('.theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;const label=theme==='dark'?'Switch to light theme':'Switch to dark theme';themeButton.setAttribute('aria-label',label);themeButton.title=label;document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#101f30':'#f6f8f9'}
try{const saved=localStorage.getItem('cooljax-theme');if(saved==='light'||saved==='dark')setTheme(saved)}catch{}
themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('cooljax-theme',next)}catch{}});
// The existing Google Form has name, phone and service fields, but no details field.
// Open a prefilled form so the visitor can review, submit, and see real confirmation.
document.getElementById('rf').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const service=document.getElementById('w').value;const known=['AC repair','Heating repair','New system install','System replacement','Tune-up / Maintenance','Thermostat install'];const url=new URL('https://docs.google.com/forms/d/e/1FAIpQLSfIl1X8PNLMRop7oNGndWV8L-rVb3RM5aQ_HY5ZALHE4AsHQQ/viewform');url.searchParams.set('usp','pp_url');url.searchParams.set('entry.1284161740',document.getElementById('n').value.trim());url.searchParams.set('entry.1327681561',document.getElementById('p').value.trim());if(known.includes(service)){url.searchParams.set('entry.1965580250',service)}else{url.searchParams.set('entry.1965580250','__other_option__');url.searchParams.set('entry.1965580250.other_option_response',service)}const opened=window.open(url.href,'_blank');if(opened){opened.opener=null;document.getElementById('st').textContent='Your service form is open in a new tab. Review your information and submit it there.'}else{window.location.assign(url.href)}});
document.getElementById('year').textContent=new Date().getFullYear();

