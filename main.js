"use strict";
const courses=[
 {id:"quality",category:["Quality management","ការគ្រប់គ្រងគុណភាព"],
  title:["Fundamentals of Quality Assurance & Quality Control","មូលដ្ឋានគ្រឹះនៃការធានាគុណភាព និងការត្រួតពិនិត្យគុណភាព"],
  desc:["Learn how preventing a defect differs from detecting one when checking a finished product.","ស្វែងយល់ពីភាពខុសគ្នារវាងការបង្ការកំហុស និងការរកឃើញកំហុសនៅពេលពិនិត្យផលិតផលសម្រេច។"],
  questions:[
    ["Which steps in a production process help prevent defects?","តើដំណាក់កាលណាខ្លះក្នុងការផលិតអាចជួយបង្ការកំហុស?"],
    ["What should you look for when inspecting a finished batch?","តើអ្នកគួរពិនិត្យអ្វីខ្លះលើផលិតផលសម្រេចមួយបាច់?"],
    ["How can inspection records help a team spot recurring issues?","តើកំណត់ត្រាត្រួតពិនិត្យអាចជួយក្រុមការងាររកឃើញបញ្ហាដដែលៗយ៉ាងដូចម្តេច?"]],
  tags:"QA QC testing inspection quality control quality assurance គុណភាព ត្រួតពិនិត្យ"},
 {id:"packaging",category:["Packaging","ការវេចខ្ចប់"],
  title:["Food Packaging Technology","បច្ចេកវិទ្យាវេចខ្ចប់ម្ហូបអាហារ"],
  desc:["Compare packaging materials and consider how storage and transport affect your choice.","ប្រៀបធៀបសម្ភារៈវេចខ្ចប់ និងស្វែងយល់ពីឥទ្ធិពលនៃការរក្សាទុក និងដឹកជញ្ជូនលើការជ្រើសរើសសម្ភារៈ។"],
  questions:[
    ["What does a specific food product need protection from?","តើផលិតផលម្ហូបអាហាររបស់អ្នកត្រូវការការការពារពីអ្វីខ្លះ?"],
    ["How do containers and flexible pouches differ in use?","តើការប្រើប្រាស់ប្រអប់ និងថង់វេចខ្ចប់មានភាពខុសគ្នាដូចម្តេច?"],
    ["How might humidity, handling and transit affect a pack?","តើសំណើម ការលើកដាក់ និងការដឹកជញ្ជូនអាចប៉ះពាល់ដល់ការវេចខ្ចប់យ៉ាងដូចម្តេច?"]],
  tags:"pack packagings materials food technology វេចខ្ចប់ បច្ចេកវិទ្យា"},
 {id:"production",category:["Team workshop","សិក្ខាសាលាជាក្រុម"],
  title:["Food Safety in Production","សុវត្ថិភាពម្ហូបអាហារក្នុងការផលិត"],
  custom:true,desc:["Request a workshop built around a food safety challenge on your own production line.","ស្នើសុំសិក្ខាសាលាផ្អែកលើបញ្ហាសុវត្ថិភាពម្ហូបអាហារនៅក្នុងខ្សែចង្វាក់ផលិតកម្មរបស់អ្នក។"],
  questions:[
    ["What product does your team make?","តើក្រុមរបស់អ្នកផលិតអ្វី?"],
    ["Which step in production would you like to focus on?","តើអ្នកចង់ផ្តោតលើដំណាក់កាលណានៃការផលិត?"],
    ["What should staff be able to do after the workshop?","តើបុគ្គលិករបស់អ្នកគួរអាចធ្វើអ្វីបានបន្ទាប់ពីសិក្ខាសាលា?"]],
  tags:"corporate team company bespoke manufacturing food safety ក្រុមហ៊ុន ផលិតកម្ម សុវត្ថិភាព"}
];
const $=id=>document.getElementById(id);
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const tg='https://t.me/foodsafetygroupcambodia';
let kh=false,filter='all',returnFocus=null;
const t=(en,km)=>kh?km:en;
const tr=pair=>pair[kh?1:0];
const nav=$('navigation'),menu=$('filtermenu'),query=$('query'),dialog=$('popup'),content=$('popContent');
const labels=[...document.querySelectorAll('[data-km]')].map(el=>[el,el.textContent,el.dataset.km]);
const pageLinks=[...nav.querySelectorAll('a')];
const cover=c=>'<div class="cover"><div class="scene '+c.id+'" aria-hidden="true"></div><span class="type">'+tr(c.category)+'</span></div>';
function listCourses(){
 const text=query.value.trim().toLocaleLowerCase().replace(/\u200b/g,'');
 const visible=courses.filter(c=>{
  if(filter!=='all'&&filter!==c.id)return false;
  const index=[...c.title,...c.category,c.tags].join(' ').toLocaleLowerCase().replace(/\u200b/g,'');
  return text.split(/\s+/).every(token=>index.includes(token));
 });
 $('courseList').innerHTML=visible.map(c=>'<article class="course">'+cover(c)+'<div class="details"><h3>'+tr(c.title)+'</h3><p>'+tr(c.desc)+'</p><button class="card-action" data-course="'+c.id+'" aria-label="'+t('View details for ','មើលព័ត៌មានលម្អិតអំពី ')+tr(c.title)+'">'+icon(c.custom?'users':'book')+(c.custom?t('Plan a workshop','រៀបចំសិក្ខាសាលា'):t('Course details','ព័ត៌មានលម្អិត'))+'</button></div></article>').join('')||
 '<div class="empty"><h3>'+t('No courses found','រកមិនឃើញវគ្គសិក្សា')+'</h3><p>'+t('Try a different term or clear the filter.','សូមសាកល្បងពាក្យផ្សេងទៀត ឬសម្អាតតម្រង។')+'</p></div>';
 document.querySelector('.catalog-info').hidden=filter==='all'&&!text;
 $('count').textContent=t(visible.length+' result'+(visible.length===1?'':'s'),'លទ្ធផល '+visible.length);
 $('filter').classList.toggle('on',filter!=='all');
 $('filter').querySelector('span').textContent=t('Filter','តម្រង')+(filter==='all'?'':' (1)');
 const choices=[{id:'all',category:['All topics','គ្រប់ប្រធានបទ']},...courses];
 menu.innerHTML=choices.map(c=>'<button type="button" data-filter="'+c.id+'" aria-pressed="'+(filter===c.id)+'" class="'+(filter===c.id?'active':'')+'">'+tr(c.category)+(filter===c.id?icon('tick'):'')+'</button>').join('');
}
function showMenu(open){
 menu.hidden=!open;$('filter').setAttribute('aria-expanded',String(open));
 if(open)menu.querySelector('.active').focus();
}
function showNav(open){
 nav.classList.toggle('open',open);$('toggle').setAttribute('aria-expanded',String(open));
 $('toggle').querySelector('use').setAttribute('href',open?'#close':'#menu');
}
function activeLink(){
 let active=pageLinks[0],limit=document.querySelector('.mast').offsetHeight+Math.min(200,innerHeight*.24);
 for(const link of pageLinks)if($(link.hash.slice(1)).getBoundingClientRect().top<=limit)active=link;
 if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=pageLinks.at(-1);
 if(active.hasAttribute('aria-current'))return;
 for(const link of pageLinks)if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
}
function changeLang(useKh){
 kh=useKh;document.documentElement.lang=kh?'km':'en';
 for(const [el,en,km] of labels)el.textContent=t(en,km);
 const btn=$('language'),l=btn.querySelector('span');
 l.textContent=t('ខ្មែរ','EN');l.lang=t('km','en');
 btn.title=t('ភាសាខ្មែរ','English');btn.setAttribute('aria-label',t('Switch to Khmer','ប្តូរទៅភាសាអង់គ្លេស'));
 query.placeholder=t('Search courses','ស្វែងរកវគ្គសិក្សា');query.setAttribute('aria-label',query.placeholder);
 $('dismiss').setAttribute('aria-label',t('Close','បិទ'));
 $('toggle').setAttribute('aria-label',t('Menu','ម៉ឺនុយ'));
 menu.setAttribute('aria-label',t('Filter by topic','តម្រងប្រធានបទ'));
 document.title=t('Tuy Sokneng | Food Safety Trainer & Consultant in Cambodia','Tuy Sokneng | គ្រូបណ្តុះបណ្តាលសុវត្ថិភាពម្ហូបអាហារ');
 listCourses();activeLink();
}
function showDialog(html,origin){
 if(!dialog.open)returnFocus=origin||document.activeElement;
 content.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 $('popTitle').focus({preventScroll:true});
}
function viewCourse(course,origin){
 const plan=course.custom;
 showDialog(cover(course)+'<div class="inner"><h2 id="popTitle" tabindex="-1">'+tr(course.title)+'</h2><p>'+tr(course.desc)+'</p><h3>'+
 (plan?t('Plan your session','រៀបចំវគ្គសិក្សា'):t('Questions to explore','សំណួរសម្រាប់ស្វែងយល់'))+
 '</h3><ul>'+course.questions.map(q=>'<li>'+tr(q)+'</li>').join('')+'</ul><button class="btn fill" data-inquire="'+course.id+'">'+icon('chat')+(plan?t('Discuss this workshop','ពិភាក្សាអំពីសិក្ខាសាលា'):t('Ask about dates and fees','សាកសួរកាលបរិច្ឆេទ និងតម្លៃ'))+'</button><p class="hint">'+
 (plan?t('The topic and format can be discussed with FSG Cambodia.','អាចពិភាក្សាប្រធានបទ និងទម្រង់ជាមួយ FSG Cambodia។'):t('Contact FSG Cambodia for the next session, location and registration details.','ទាក់ទង FSG Cambodia សម្រាប់វគ្គបន្ទាប់ ទីតាំង និងការចុះឈ្មោះ។'))+'</p></div>',origin);
}
function inquire(topic,origin){
 const course=courses.find(c=>c.id===topic),team=topic==='team'||course?.custom;
 const message=team?t('Hello FSG Cambodia, I would like to discuss '+(course?'a food safety workshop for our production team.':'training for our company.')+'\nTeam size: \nTraining topic: \nPreferred dates: ','សួស្តី FSG Cambodia! ខ្ញុំចង់ពិភាក្សាអំពី'+(course?'សិក្ខាសាលាសុវត្ថិភាពម្ហូបអាហារសម្រាប់ក្រុមផលិតកម្ម។':'វគ្គបណ្តុះបណ្តាលសម្រាប់ក្រុមហ៊ុន។')+'\nចំនួនអ្នកចូលរួម៖ \nប្រធានបទ៖ \nកាលបរិច្ឆេទចង់បាន៖ '):course?t('Hello FSG Cambodia, I’m interested in '+tr(course.title)+'. Could you share the next dates, location, fee and how to register?','សួស្តី FSG Cambodia! ខ្ញុំចាប់អារម្មណ៍លើវគ្គ «'+tr(course.title)+'»។ សូមជួយប្រាប់ពីកាលបរិច្ឆេទ ទីកន្លែង តម្លៃ និងរបៀបចុះឈ្មោះ។'):t('Hello FSG Cambodia, could you share the upcoming short courses and help me choose one?','សួស្តី FSG Cambodia! តើអាចជួយប្រាប់ខ្ញុំអំពីវគ្គសិក្សាខ្លីៗដែលនឹងមកដល់ និងជួយណែនាំខ្ញុំជ្រើសវគ្គបានទេ?');
 showDialog('<div class="inner write"><div class="kicker">FSG Cambodia</div><h2 id="popTitle" tabindex="-1">'+(team?t('Plan team training','ការបណ្តុះបណ្តាលជាក្រុម'):t('Get in touch','ទាក់ទងមកយើង'))+'</h2><p>'+t('Edit and copy your inquiry, then open Telegram to paste it into your conversation with FSG Cambodia.','កែសម្រួល និងចម្លងសារ រួចបើក Telegram ដើម្បីបិទភ្ជាប់សារក្នុងការសន្ទនាជាមួយ FSG Cambodia។')+'</p><label for="draft">'+t('Your message','សាររបស់អ្នក')+'</label><textarea id="draft" rows="5"></textarea><div class="buttons"><button class="btn outline" id="copy">'+icon('copy-icon')+t('Copy message','ចម្លងសារ')+'</button><a class="btn fill" href="'+tg+'" target="_blank" rel="noopener">'+icon('tg')+t('Open Telegram','បើក Telegram')+'</a></div><p id="note" class="hint" role="status">'+t('Your message stays here until you share it.','សាររបស់អ្នកនៅទីនេះរហូតដល់អ្នកចែករំលែក។')+'</p><a href="'+tg+'" class="direct" target="_blank" rel="noopener">@foodsafetygroupcambodia</a></div>',origin);
 $('draft').value=message;
 $('copy').onclick=async()=>{
  const field=$('draft'),note=$('note');let copied=false;
  if(!field.value.trim()){field.focus();note.textContent=t('Write a message to copy.','សូមសរសេរសារដើម្បីចម្លង។');return}
  try{await navigator.clipboard.writeText(field.value);copied=true}catch{
   field.select();try{copied=document.execCommand('copy')}catch{}
  }
  note.textContent=copied?t('Copied. Paste the message in Telegram.','បានចម្លង។ សូមបិទភ្ជាប់សារក្នុង Telegram។'):t('Select the message and copy it with your device.','សូមជ្រើសរើសសារ រួចចម្លងនៅលើឧបករណ៍របស់អ្នក។');
 };
}
document.addEventListener('click',e=>{
 const target=e.target;
 if(!target.closest('.options'))showMenu(false);
 if(!target.closest('#toggle'))showNav(false);
 const btn=target.closest('[data-course],[data-inquire],[data-filter]');
 if(!btn)return;
 if(btn.dataset.course)viewCourse(courses.find(c=>c.id===btn.dataset.course),btn);
 if(btn.dataset.inquire)inquire(btn.dataset.inquire,btn);
 if(btn.dataset.filter){filter=btn.dataset.filter;showMenu(false);listCourses();$('filter').focus({preventScroll:true})}
});
$('language').onclick=()=>{changeLang(!kh);try{localStorage.setItem('fsg-language',kh?'km':'en')}catch{}};
$('toggle').onclick=()=>showNav(!nav.classList.contains('open'));
$('filter').onclick=()=>showMenu(menu.hidden);
query.addEventListener('input',listCourses);query.onfocus=()=>showMenu(false);
$('clear').onclick=()=>{query.value='';filter='all';listCourses();query.focus()};
$('dismiss').onclick=()=>dialog.close();
dialog.addEventListener('close',()=>{returnFocus?.focus({preventScroll:true});content.replaceChildren()});
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.getBoundingClientRect){const r=dialog.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dialog.close()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open){
   if(!menu.hidden){showMenu(false);$('filter').focus()}
   if(nav.classList.contains('open')){showNav(false);$('toggle').focus()}
 }
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.options'))showMenu(false)});
window.addEventListener('scroll',activeLink,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>920)showNav(false);activeLink()});
let chosen=false;try{chosen=localStorage.getItem('fsg-language')==='km'}catch{}
changeLang(chosen);

// Animate once on entry. Content stays visible if observation is unavailable.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
 const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   const element = entry.target;
   reveal.unobserve(element);
   element.classList.add('enter');
   element.addEventListener('animationend', () => element.classList.remove('enter'), {once:true});
  }
 });
 document.querySelectorAll('.cards .course, .split > div').forEach(element => {
  if (element.getBoundingClientRect().top >= innerHeight) reveal.observe(element);
 });
}
