const $=s=>document.querySelector(s),tr=(e,a)=>locale==='ar'?a:e;
const names=[['Vitamin C','فيتامين سي'],['Omega 3','أوميغا ٣'],['Daily Multi','مالتي فيتامين يومي'],['Vitamin D3','فيتامين د٣'],['Magnesium','مغنيسيوم'],['Daily Fiber','ألياف يومية']];
const forms=[['Tablets','أقراص'],['Capsules','كبسولات'],['Powder','مسحوق']];
const cats=['vitamins','supplements','daily'],formId=[0,1,0,1,0,2],photos=[0,1,2,2,0,1];
const category=i=>$('[data-filter="'+cats[i%3]+'"]').textContent;
const label=i=>tr(...names[i]),format=i=>tr(...forms[formId[i]]);
const heart=$('#savedNav svg').outerHTML, panel=$('#panel'),inside=$('#inside');
let saved=new Set(),current='all',choice=-1,formChoice=-1,previous='',view='',selected=0,persistent=true;
try{saved=new Set(JSON.parse(localStorage.getItem('wellness.v4')||'[]').filter(i=>Number.isInteger(i)&&names[i]))}catch{persistent=false}
function saveBtn(i,full=false){let on=saved.has(i),title=on?tr('Remove from favorites','إزالة من المفضلة'):tr('Save to favorites','حفظ في المفضلة');return '<button class="saveBtn '+(full?'wide':'')+'" data-save="'+i+'" aria-label="'+title+' · '+label(i)+'" aria-pressed="'+on+'">'+heart+(full?title:'')+'</button>'}
function count(){const n=$('#counter');n.hidden=!saved.size;n.textContent=saved.size;$('#savedNav').ariaLabel=tr('Favorites','المفضلة')+' '+saved.size}
function art(i){return '<span class="photo pic'+photos[i]+'"></span>'}
function filterProducts(f){
 current=f;
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',f===b.dataset.filter);b.setAttribute('aria-pressed',String(f===b.dataset.filter))});
 $('#catalog').innerHTML=names.map((_,i)=>current==='all'||cats[i%3]===current?
 '<article class="item">'+saveBtn(i)+'<button class="preview" data-preview="'+i+'">'+art(i)+'<span class="altpic alt'+i+'"></span><span class="quick">'+tr('Quick view','عرض سريع')+'</span></button><button class="itemTitle" data-preview="'+i+'">'+label(i)+'</button><div class="meta">'+category(i)+' · '+format(i)+'</div></article>':'').join('');
 count()
}
const opt=(a,b)=>'<button class="option" data-act="'+a+'">'+b+'</button>';
function openView(key){
 view=key;let title='',body='',back='';
 if(key==='find'||key==='formats'){
 const first=key==='find';title=first?tr('Which category?','بتدور على إيه؟'):tr('Which format?','بتفضّل أي شكل؟');
 if(!first)back='find';
 const options=first?cats.map((_,i)=>category(i)):forms.map(f=>tr(...f));
 body='<div class="choices">'+[...options,tr('Any','كل الاختيارات')].map((t,i)=>opt((first?'cat':'form')+(i===3?'-1':i),t)).join('')+'</div>'
 }else if(key==='results'||key==='saved'){
 const fav=key==='saved';title=fav?tr('Your favorites','المفضلة'):tr('Your matches','نتائج اختياراتك');
 const items=names.map((_,i)=>i).filter(i=>fav?saved.has(i):(choice<0||i%3===choice)&&(formChoice<0||formId[i]===formChoice));
 if(!fav){back='formats';body='<p>'+[choice<0?tr('All categories','كل الفئات'):category(choice),formChoice<0?tr('All formats','كل الأشكال'):tr(...forms[formChoice])].join(' · ')+'</p>'}
 body+=items.length?items.map(i=>'<div class="result"><button data-preview="'+i+'">'+art(i)+'<span><b>'+label(i)+'</b><br>'+format(i)+'</span></button>'+saveBtn(i)+'</div>').join(''):'<p>'+(fav?tr('Use the heart on any product to save it here.','اضغط على القلب بجانب المنتج عشان تحفظه هنا.'):tr('No sample matches both choices. Try another format.','مافيش منتج تجريبي مطابق للاختيارين. جرّب شكل تاني.'))+'</p>';
 body+=fav?opt('browse',tr('Browse the collection','تصفح المجموعة')):opt('find',tr('Start again','اختار من جديد'))
 }else{
 const i=selected;back=previous;title=label(i);
 body='<div class="detailArt">'+art(i)+'</div><dl><dt>'+tr('Category','الفئة')+'</dt><dd>'+category(i)+'</dd><dt>'+tr('Format','الشكل')+'</dt><dd>'+format(i)+'</dd></dl>'+saveBtn(i,true)+opt('label',tr('Explore the label','استكشف تفاصيل العبوة'))
 }
 inside.innerHTML=(back?'<button class="goBack" data-act="'+back+'">'+tr('Back','رجوع')+'</button>':'')+'<h2 tabindex="-1" id="panelTitle">'+title+'</h2>'+body+'<p class="note">'+tr('Sample catalog for preview. Ordering is unavailable.','كتالوج تجريبي للمعاينة. الطلب غير متاح حاليًا.')+(!persistent?tr(' Favorites last for this visit only.',' المفضلة متاحة خلال الزيارة دي فقط.'):'')+'</p>';
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('#panelTitle').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('save'in d){const i=+d.save;if(saved.has(i))saved.delete(i);else saved.add(i);
 try{localStorage.setItem('wellness.v4',JSON.stringify([...saved]))}catch{persistent=false}
 count();if(view==='saved'&&panel.open)openView('saved');
 document.querySelectorAll('[data-save="'+i+'"]').forEach(el=>{const focused=el===document.activeElement;const tmp=document.createElement('div');tmp.innerHTML=saveBtn(i,el.classList.contains('wide'));const fresh=tmp.firstChild;el.replaceWith(fresh);if(focused)fresh.focus({preventScroll:true})});return}
 if('preview'in d){previous=panel.open?view:'';selected=+d.preview;openView('detail')}
 if('find'in d||b.id==='savedNav'||b.id==='savedEnd'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');openView('find'in d?'find':'saved')}
 if(b.id==='dismiss')panel.close();
 if(d.act){const a=d.act;if(a.startsWith('cat')){choice=+a.slice(3);openView('formats')}else if(/^form-?\d/.test(a)){formChoice=+a.slice(4);openView('results')}else if(['label','browse'].includes(a)){panel.close();if(a==='browse')filterProducts('all');$(a==='label'?'#showcase':'#collection').scrollIntoView()}else openView(a)}
});
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
function refreshEdition(){filterProducts(current);$('#dismiss').ariaLabel=tr('Close','إغلاق');menu.ariaLabel=tr('Menu','القائمة');document.querySelectorAll('.slide-choice').forEach(b=>b.ariaLabel=b.innerText);document.title=tr('Wellness in Motion — Dr. Osama','العناية اليومية — د. أسامة')}
[langButton,footerLang].forEach(b=>b.addEventListener('click',refreshEdition));refreshEdition();
hero.addEventListener('pointermove',e=>{if(reducedMotion.matches||e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX/r.width-.5)*16)+'px');hero.style.setProperty('--my',(((e.clientY-r.top)/r.height-.5)*12)+'px')});
