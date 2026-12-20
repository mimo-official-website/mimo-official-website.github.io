const modes={
device:{title:'A personality of its own.',intro:'No PC or internet needed for these basic interactions. MIMO reacts to your touch and movement.',req:'Powered MIMO · motion sensor required for motion responses',art:'touch.png',artAlt:'Touch interaction guide showing single tap, triple tap and long touch',label:'Touch interaction guide',cards:[
['☝','Touch reactions','Tap once gently for a playful expression.'],
['◌','Petting & comfort','Hold gently for about 0.65–2.9 seconds, then release.'],
['▰','Battery status','Tap three times quickly while MIMO is idle.'],
['⤾','Motion reactions','Lift or tilt gently. Avoid shaking or dropping MIMO.'],
['◷','Saved routines','Configure routines and alarms beforehand; a valid clock is required.'],
['◉','Personality & wake','Enjoy idle reactions, or touch to wake from standby or dismiss an active alarm.'],
['◖','Trained offline voice','Experimental. After PC calibration, say MIMO, wait for the cue, then try “Dance”, “Coin flip” or another trained phrase.']
],tip:'For conversational AI, switch to Online. A three-second hold requests online voice, not an offline reaction.',page:37},
pc:{title:'More control. More ways to play.',intro:'Use MIMO Official on Windows over the MIMO hotspot or an authorized shared Wi-Fi connection.',req:'Windows PC · local Wi-Fi · webcam for Vision',art:'control.webp',artAlt:'MIMO Official Control page',label:'MIMO Official · Control',cards:[
['▣','Direct PC commands','Enable Direct PC Commands in Settings. Say “Open Calculator” or “Volume up” near MIMO.'],
['◖','Optional PC assistant','Type local commands or use the optional PC microphone. Open apps, manage media and save PC memory.'],
['▧','Custom OLED display','Select Camera or Gallery, prepare an image, send text, and choose display animations. Photo transfer is local.'],
['◎','MIMO Vision','Wave, thumbs up, peace, fist, open palm and finger counting. Enable the PC webcam; use Social awareness to manage consenting face profiles.'],
['◈','Personality & profiles','Choose Playful, Curious or Calm, set favorites and birthdays, and enable spontaneous play.'],
['♫','Theater & games','Choose a performance or play Coin flip, Dice, Rock paper scissors, Tic-tac-toe or Snack Trail.'],
['◷','Timers & routines','Sync the clock, set timers, two scheduled alarms, daily check-in and quiet hours. Use Home > Timer or Settings > Open Routines.'],
['⚙','Device management','Check diagnostics, authorize a PC, connect by local IP, rename MIMO and manage Wi-Fi and hotspot credentials.'],
['◐','Personalize MIMO','Set light/dark appearance, preset or custom accents, desktop/keychain motion modes and relative audio levels.'],
['◖','Wake word and memory','Calibrate the experimental wake word or train offline phrases; choose Touch only or Mic off, and manage owner name and memory.'],
['⏻','Power management','Turn the OLED screen on or off, or enter standby. Touch MIMO to wake from deep sleep.']
],tip:'Basic PC commands can work offline; YouTube, Spotify and web searches need internet. Music from those services plays on the PC.',page:38},
online:{title:'Talk to MIMO, wherever you are.',intro:'Internet connects MIMO to conversational AI and enables supported remote control from the Windows app.',req:'Internet-connected MIMO · PC required for remote app control',art:'hero.webp',artAlt:'MIMO device illustration',label:'Online voice interaction',cards:[
['◖','Touch-to-talk','Hold MIMO about 3 seconds, release, wait for listening eyes, ask a question and listen.'],
['✦','Conversational AI','Ask a question or chat naturally; the physical device microphone and speaker handle the conversation.'],
['◌','Stop conversation','Touch MIMO while voice is active, or wait for the response to finish.'],
['▣','Talk from the app','Over a local app connection, select Talk on MIMO, Stop voice or Voice status.'],
['◎','MIMO Online','In Settings, enter your authorized credentials and connect. Both MIMO and PC need internet for remote control.'],
['▧','Remote controls','Monitor status, change speaker volume, send text or clear the display, and use supported games, performances and Vision events. Photos stay local.'],
['♫','Web media & search','Use supported PC commands or the optional assistant to launch YouTube, Spotify and search the web. Audio plays on the PC.'],
['◉','Experimental wake word','After wake calibration, try the wake word; touch-to-talk is recommended.']
],tip:'Online AI and MIMO Online are different services. Remote photo transfer is not supported; use a local connection.',page:39}
};
function render(mode){const m=modes[mode],content=document.getElementById('mode-content');document.querySelectorAll('.tab').forEach(t=>{const yes=t.dataset.mode===mode;t.classList.toggle('active',yes);t.setAttribute('aria-selected',String(yes));t.tabIndex=yes?0:-1;});content.setAttribute('aria-labelledby','tab-'+mode);content.innerHTML=`<div class="mode-intro"><div><span class="requirement">${m.req}</span><h3>${m.title}</h3><p>${m.intro}</p><a class="text-link" href="assets/MIMO_Official_User_Manual_v1.0.pdf#page=${m.page}" target="_blank" rel="noopener">View complete reference · p. ${m.page}</a></div><figure><img src="assets/${m.art}" alt="${m.artAlt}"><figcaption>${m.label}</figcaption></figure></div><div class="feature-grid">${m.cards.map(c=>`<article class="feature-card"><div class="feature-icon" aria-hidden="true">${c[0]}</div><h4>${c[1]}</h4><p>${c[2]}</p></article>`).join('')}</div><p class="mode-tip"><span>i</span>${m.tip}</p><details class="reference"><summary>Complete feature &amp; command reference</summary><div class="reference-body">${reference[mode].map(group=>`<article class="reference-group"><h4>${group[0]}</h4><ul>${group[1].map(line=>`<li>${line}</li>`).join("")}</ul><p class="ref-link"><a class="text-link" href="assets/MIMO_Official_User_Manual_v1.0.pdf#page=${group[2]}" target="_blank" rel="noopener">Manual · p. ${group[2]}</a></p></article>`).join("")}</div></details>`; applyThemeImages();}
const tabs=[...document.querySelectorAll('.tab')];tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>render(tab.dataset.mode));tab.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();tabs[j].focus();render(tabs[j].dataset.mode);});});render('device');
const screens={home:'See device status, battery, firmware and connectivity at a glance.',control:'Prepare OLED photos, send messages, manage power and access interactions.',vision:'Use the webcam with camera selection, rotation and mirroring. The camera is off until enabled.'};document.querySelectorAll('.app-switch button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.app-switch button').forEach(t=>t.classList.toggle('active',t===b));const s=b.dataset.screen;document.getElementById('app-screen').src='assets/'+(s==='home'&&document.documentElement.dataset.theme==='light'?'home-light':s)+'.webp';document.getElementById('app-screen').alt='MIMO Official '+s+' page';document.getElementById('screen-desc').textContent=screens[s];}));

function applyThemeImages(){
 const light=document.documentElement.dataset.theme==='light';
 document.getElementById('theme-toggle').setAttribute('aria-pressed',String(light));
 document.getElementById('theme-toggle').setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');
 document.getElementById('theme-icon').textContent=light?'☾':'☀';
 document.getElementById('theme-text').textContent=light?'Dark mode':'Light mode';
 document.getElementById('hero-image').src='assets/'+(light?'hero-light':'hero')+'.webp';
 const screen=document.querySelector('.app-switch button.active')?.dataset.screen||'home';
 document.getElementById('app-screen').src='assets/'+(screen==='home'&&light?'home-light':screen)+'.webp';
}
document.getElementById('theme-toggle').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;try{localStorage.setItem('mimo-theme',next)}catch(e){}applyThemeImages();});
applyThemeImages();
