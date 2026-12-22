(function(){
  'use strict';
  var $ = function(s){ return document.querySelector(s); };
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function toast(msg){
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function(){ t.classList.remove('show'); }, 1800);
  }
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem('vt-theme'); } catch(e){}
  if(saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
  function isLight(){ return root.getAttribute('data-theme') === 'light'; }
  function sync(){ $('#themeBtn').textContent = isLight() ? 'dark' : 'light'; }
  function setTheme(x){
    root.setAttribute('data-theme', x);
    try { localStorage.setItem('vt-theme', x); } catch(e){}
    $('meta[name="theme-color"]').setAttribute('content', x === 'light' ? '#ffffff' : '#000000');
    sync();
  }
  sync();
  $('#themeBtn').addEventListener('click', function(){ setTheme(isLight() ? 'dark' : 'light'); });
  $('#printBtn').addEventListener('click', function(){ window.print(); });
  $('#copyBtn').addEventListener('click', function(){
    var u = 'https://github.com/VsakTech';
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(u).then(function(){ toast('copied ' + u); }).catch(function(){ toast(u); });
    } else toast(u);
  });

  var out = $('#termOutput'), input = $('#termInput');
  var history = [], idx = 0;
  var COMMANDS = ['help','about','projects','skills','neofetch','theme','contact','date','echo','history','clear','whoami'];
  var PROJECTS = [
    ['my-livecontainer','KyakContainer — Swift, LiveContainer fork'],
    ['game','Lucky Streak — 9 HTML/JS games + SwiftUI'],
    ['Fiji-Studio','Fiji Studio — mobile design app'],
    ['TWRP-ios','TWRP for iPhone — offline fake recovery']
  ];
  var SKILLS = ['Swift / SwiftUI 92%','iOS internals 88%','HTML/CSS/JS 90%','UI/UX & SVG 86%','GitHub Actions 82%','Python / Pyodide 74%'];
  function line(html, cls){
    var d = document.createElement('div');
    if(cls === 'cmd'){
      d.className = 'cmd';
      var b = document.createElement('b'); b.textContent = '❯';
      d.appendChild(b); d.appendChild(document.createTextNode(html));
    } else { if(cls) d.className = cls; d.innerHTML = html; }
    out.appendChild(d); out.scrollTop = out.scrollHeight;
  }
  function run(raw){
    var s = raw.trim(); if(!s) return;
    history.push(s); idx = history.length;
    line(s, 'cmd');
    var p = s.split(/\s+/), cmd = p[0].toLowerCase(), arg = p.slice(1).join(' ');
    if(cmd === 'help') line('<span class="accent">help about projects skills neofetch theme contact date echo history clear</span>');
    else if(cmd === 'about' || cmd === 'whoami') line('Vsak Tech (<span class="accent">@vsaktech</span>) — iOS & web developer. Swift / SwiftUI apps, web tools, small utilities.');
    else if(cmd === 'projects') PROJECTS.forEach(function(x){ line('  <span class="accent">' + x[0] + '</span> — ' + esc(x[1])); });
    else if(cmd === 'skills') SKILLS.forEach(function(x){ line('  ' + esc(x)); });
    else if(cmd === 'neofetch'){
      line('<span class="accent">@vsaktech</span> — Vsak Tech');
      line('  stack: Swift, SwiftUI, HTML/CSS/JS');
      line('  repos: 6 total · 4 public');
      line('  colors: black · white · lime');
    }
    else if(cmd === 'theme'){
      if(arg === 'light' || arg === 'dark') setTheme(arg); else setTheme(isLight() ? 'dark' : 'light');
      line('theme: ' + (isLight() ? 'light' : 'dark'));
    }
    else if(cmd === 'contact') line('github: <span class="accent">https://github.com/VsakTech</span>');
    else if(cmd === 'date') line(new Date().toString());
    else if(cmd === 'echo') line(esc(arg));
    else if(cmd === 'history') history.forEach(function(h,i){ line('  ' + (i+1) + '  ' + esc(h)); });
    else if(cmd === 'clear') out.innerHTML = '';
    else line('command not found: ' + esc(cmd) + ' — type help');
  }
  $('#termForm').addEventListener('submit', function(e){ e.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', function(e){
    if(e.key === 'ArrowUp'){ e.preventDefault(); if(idx > 0) input.value = history[--idx]; }
    else if(e.key === 'ArrowDown'){ e.preventDefault(); if(idx < history.length - 1) input.value = history[++idx]; else { idx = history.length; input.value = ''; } }
    else if(e.key === 'Tab'){
      e.preventDefault(); var v = input.value.toLowerCase();
      var hit = COMMANDS.find(function(c){ return c.indexOf(v) === 0 && v.length; });
      if(hit) input.value = hit;
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('.term-quick button'), function(b){
    b.addEventListener('click', function(){ run(b.getAttribute('data-cmd')); });
  });
  window.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && document.activeElement === input) input.blur();
    if(e.key === '/' && document.activeElement !== input){ e.preventDefault(); input.focus(); }
    if((e.key === 't' || e.key === 'T') && document.activeElement !== input) setTheme(isLight() ? 'dark' : 'light');
  });
  line('<span class="accent">vsaktech</span> — type help');
})();