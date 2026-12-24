const lang=document.documentElement.lang, ko=lang==='ko';
const route=p=>lang+(p?'-'+p.id:'')+'.html';
const currentProject=()=>catalog.find(p=>location.pathname.endsWith('/'+route(p)));
const baseTitle=ko?'Beomy.ai | 인터랙티브 웹 디자인과 AI 프롬프트':'Beomy.ai | Interactive Web Design & AI Prompts';
const projectTitleFor=p=>p.title+' · '+({"beomy-bear": ["커서를 따라보는 곰 캐릭터 웹사이트", "A bear that follows your cursor"], "beomy-bot": ["커서를 따라보는 로봇 웹사이트", "A robot that follows your cursor"], "house-tour": ["도면으로 지은 3D 주택 투어", "Scroll-through 3D home"], "rabbit-rest": ["걸어 들어가는 3D 카페 매장", "Walkable 3D cafe"], "mythos": ["오디세우스의 귀향 · 스크롤로 보는 프레스코화", "The Return of Odysseus · An interactive fresco"], "discourse": ["유화가 방송이 되는 시네마틱 스크롤 웹", "Cinematic scroll film website"], "eclipse": ["이클립스 캔디 인터랙티브 웹", "Interactive mint showcase"], "cosmetic-website": ["스킨케어 스크롤 웹 디자인", "Skincare scroll animation"], "soft-arch": ["가구 컬러 선택 웹 디자인", "Interactive furniture design"], "akka": ["이미지 아카이브 웹 디자인", "Interactive image archive"]})[p.id][ko?0:1]+' | Beomy.ai';
function visitProject(p){
 document.title=projectTitleFor(p);
 history.pushState({gallery:true},'',route(p));
 measure('project_click',p);
 openDetails(p);
}
function leaveProject(){
 if(!currentProject())return;
 document.title=baseTitle;
 if(history.state?.gallery)history.back();
 else history.replaceState(null,'',route(null));
}
function showRoute(){
 const p=currentProject();
 document.title=p?projectTitleFor(p):baseTitle;
 if(!p){if(drawer.open)drawer.close();return}
 if(!drawer.open){
 lastCard=document.querySelector('[data-work="'+p.id+'"]');
 openDetails(p);
 }
}
window.addEventListener('popstate',showRoute);
async function shareProject(p,btn){
 const url=new URL(route(p),location.href).href;
 try{await navigator.clipboard.writeText(url)}
 catch{modal(ko?'링크 복사':'Copy link','','<div class="body"><input aria-label="URL" readonly style="width:100%"></div>');const field=$('#content input');field.value=url;field.select();return}
 measure('project_share',p);
 const label=ko?'복사 완료':'Copied';
 btn.innerHTML=icon('check')+'<span>'+label+'</span>';
 btn.setAttribute('aria-label',label);
 clearTimeout(btn.timer);
 btn.timer=setTimeout(()=>{btn.innerHTML=shareLabel;btn.removeAttribute('aria-label')},1800)
}
const shareLabel='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/></svg><span>'+(ko?'링크 복사':'Copy link')+'</span>';
const measurementId='G-59H73C8SLP';
const enabled=/^G-[A-Z0-9]+$/.test(measurementId)&&location.protocol==='https:'&&!['localhost','127.0.0.1'].includes(location.hostname);
let running=false;
function ga(){window.dataLayer.push(arguments)}
function measure(name,p){
 if(!running)return;
 ga('event',name,{project_id:p.id,project_name:p.title,content_group:p.type,site_language:lang,page_location:new URL(route(p),location.href).href,page_title:projectTitleFor(p)})
}
function startAnalytics(){
 if(!enabled||running)return;
 running=true;
 window.dataLayer=window.dataLayer||[];
 ga('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 ga('js',new Date());
 ga('config',measurementId,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_prefix:'beomy',cookie_expires:15552000});
 const script=document.createElement('script');
 script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
 document.head.append(script);
}
const privacyLabel=ko?'개인정보 및 쿠키 설정':'Privacy & cookies';
const choiceText=ko?'방문 수와 작품별 클릭·복사를 세기 위해 Google Analytics 쿠키를 사용해요. 원하지 않으면 거부를 눌러 주세요.':'We use Google Analytics cookies to count visits, project clicks and prompt copies. Choose Decline to opt out.';
const options='<button data-choice="no">'+(ko?'거부':'Decline')+'</button><button data-choice="yes">'+(ko?'확인':'OK')+'</button>';
const banner=document.createElement('section');
banner.className='consent';
banner.setAttribute('aria-label',privacyLabel);
banner.innerHTML='<div>'+choiceText+' <button class="privacy">'+privacyLabel+'</button></div><div class="choices">'+options+'</div>';
function placeNotice(){
 if(!enabled||getPref('analytics')||dismissed)return;
 if(drawer.open)drawer.querySelector('.inside').prepend(banner);
 else document.querySelector('footer').before(banner)
}
let dismissed=false;
function choose(yes){
 dismissed=true;
 setPref('analytics',yes?'yes':'no');
 banner.remove();
 if(dialog.open)dialog.close();
 if(yes)startAnalytics();
 else if(enabled){
 window['ga-disable-'+measurementId]=true;
 document.cookie.split(';').forEach(pair=>{
 const key=pair.trim().split('=')[0];
 if(/^beomy_ga/.test(key))document.cookie=key+'=; Max-Age=0; Path=/'
 });
 if(running)location.reload()
 }
}
function privacy(){
 const info=ko?'언어, 테마, 재생 설정, 북마크와 동의 여부는 이 브라우저에 저장됩니다. 거부하지 않으면 Google Analytics 4가 쿠키 식별자와 방문 페이지, 유입 경로, 기기·대략적인 지역 정보, 작품 클릭, 공유 링크 복사, 프롬프트 복사 성공을 처리합니다. 분석 쿠키의 설정 기간은 180일이며 재방문 시 갱신될 수 있습니다. 검색어와 복사한 프롬프트 본문은 분석 이벤트로 보내지 않습니다. 광고 기능은 꺼져 있습니다. 언제든 여기서 거부하면 이 브라우저의 향후 분석을 중단합니다. 사이트 호스팅은 GitHub Pages를 사용합니다.':'Language, theme, motion, bookmarks and consent are saved in this browser. Unless you decline, Google Analytics 4 processes cookie identifiers, page visits, referrers, device details, approximate location, project clicks, link copies and successful prompt copies. Analytics cookies are set for 180 days and can renew on return visits. We exclude search input and prompt text from our events and disable advertising features. Decline here at any time to stop future measurement in this browser. Hosting is provided by GitHub Pages.';
 modal(privacyLabel,'','<div class="body"><p>'+info+'</p><p><a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google ↗</a> · <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub ↗</a></p>'+(enabled?'<p>'+choiceText+'</p><div class="choices">'+options+'</div>':'')+'</div>')
}
const channels=[[/(^|\.)inf\.run$|(^|\.)inflearn\.com$/,'inflearn'],[/(^|\.)youtube\.com$|(^|\.)youtu\.be$/,'youtube'],[/(^|\.)instagram\.com$/,'instagram'],[/(^|\.)threads\.(net|com)$/,'threads'],[/(^|\.)(x|twitter)\.com$/,'x']];
document.addEventListener('click',e=>{
 if(!running)return;
 const a=e.target.closest('a[href]');if(!a)return;
 let u;try{u=new URL(a.href,location.href)}catch{return}
 if(u.protocol==='mailto:'){ga('event','contact_click',{link_url:a.href,site_language:lang});return}
 if(u.hostname===location.hostname)return;
 const hit=channels.find(([re])=>re.test(u.hostname));
 ga('event',hit?'channel_click':'reference_click',{channel:hit?hit[1]:u.hostname,link_url:u.href,site_language:lang,page_location:location.href});
},true);
document.addEventListener('click',e=>{
 if(e.target.closest('.privacy'))privacy();
 const choice=e.target.closest('[data-choice]');
 if(choice)choose(choice.dataset.choice==='yes')
});
document.querySelector('footer').insertAdjacentHTML('beforeend','<button class="privacy">'+privacyLabel+'</button>');

/* 강의·채널 링크: 작품 상세 아래 한 줄 + 푸터 */
const course=ko
 ?{href:'https://inf.run/vHnSV',img:'assets/course-vibe.jpg',label:'온라인 강의 · 5편 무료',title:'바이브 코딩 & 바이브 디자인',sub:'이런 사이트, AI로 직접 만드는 법'}
 :{href:'https://www.youtube.com/@beom-ssaem',img:'assets/course-vibe.jpg',label:'YouTube',title:'How each site is made',sub:'Full build videos, step by step'};
function addCourse(){
 const files=drawer.querySelector('.inside .files');
 if(!files||drawer.querySelector('.course'))return;
 files.insertAdjacentHTML('afterend','<a class="course" href="'+course.href+'" target="_blank" rel="noopener"><img src="'+course.img+'" alt="" width="96" height="60" loading="lazy"><span class="ct"><small>'+course.label+'</small><b>'+course.title+'</b><i>'+course.sub+'</i></span><svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>');
}
new MutationObserver(addCourse).observe(drawer,{childList:true});addCourse();
const sIcon={
 yt:'<svg class="f" viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>',
 x:'<svg class="f" viewBox="0 0 24 24"><path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2H4.3l13.3 17.5Z"/></svg>',
 th:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17.6 7.4C16.8 4.9 14.8 3.5 12 3.5c-4.5 0-7.2 3.2-7.2 8.5s2.7 8.5 7.2 8.5c3.6 0 6.2-2 6.2-5 0-2.6-2.2-4.3-5.8-4.3-2.4 0-3.9 1.1-3.9 2.7 0 1.4 1.2 2.4 3 2.4 2.6 0 3.9-2 3.6-6.1"/></svg>',
 inf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z"/><path d="M6.5 11.5v4.2c0 1.3 2.5 2.8 5.5 2.8s5.5-1.5 5.5-2.8v-4.2M22 9.5v5"/></svg>'};
const sLink=(href,k,label,iconOnly)=>'<a href="'+href+'" target="_blank" rel="noopener"'+(iconOnly?' aria-label="'+label+'" title="'+label+'"':'')+'>'+sIcon[k]+(iconOnly?'':label)+'</a>';
document.querySelector('footer').insertAdjacentHTML('beforeend','<nav class="social" aria-label="'+(ko?'범쌤 채널':'Channels')+'">'+sLink('https://www.youtube.com/@beom-ssaem','yt','YouTube')+sLink('https://www.instagram.com/beom.ssaem/','ig','Instagram')+sLink('https://x.com/beom_ssaem','x','X',true)+(ko?sLink('https://www.threads.com/@beom.ssaem','th','Threads')+sLink('https://inf.run/vHnSV','inf','온라인 강의'):'')+'</nav>');
window.addEventListener('storage',e=>{if(e.key==='beomy-analytics')location.reload()});
if(getPref('analytics')!=='no')startAnalytics();
showRoute();
