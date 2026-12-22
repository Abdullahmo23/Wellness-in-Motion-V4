document.documentElement.classList.add('js');
const langButton=document.querySelector('#lang'),footerLang=document.querySelector('#footerLang'),menu=document.querySelector('#menu'),nav=document.querySelector('#navigation'),dialog=document.querySelector('#productDialog');
let locale='en',currentProduct=0,lastFocused=null;
const products=[['Vitamins','الفيتامينات'],['Supplements','المكملات الغذائية'],['Daily essentials','الأساسيات اليومية']];
function setLanguage(lang){locale=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-en][data-ar]').forEach(el=>{el.textContent=el.dataset[lang]});langButton.textContent=footerLang.textContent=lang==='ar'?'English':'العربية';langButton.setAttribute('aria-label',lang==='ar'?'تغيير اللغة إلى الإنجليزية':'Switch to Arabic');}
function toggle(){setLanguage(locale==='en'?'ar':'en')}
langButton.addEventListener('click',toggle);footerLang.addEventListener('click',toggle);
menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>filterProducts(btn.dataset.filter)));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
setLanguage('en');

// Three original campaign slides, with manual navigation and optional autoplay.
const hero=document.querySelector('.hero-slider'),heroCopy=document.querySelector('#heroCopy'),slideButtons=[...document.querySelectorAll('[data-slide]')],slideArts=[...document.querySelectorAll('.slide-art')],pauseButton=document.querySelector('#heroPause');
const slides=[
 {eyebrow:['EVERYDAY WELLNESS','عناية يومية'],title:['Wellness,','صحتك،'],accent:['reimagined.','بمفهوم جديد.'],description:['Explore vitamins and supplements by category, compare formats and save your favorites.','تصفّح الفيتامينات والمكمّلات، وقارن بين أشكالها واحفظ اختياراتك المفضلة.'],cta:['Explore the collection','استكشف المجموعة'],href:'#collection'},
 {eyebrow:['THE ESSENTIALS','الأساسيات اليومية'],title:['Simply','بساطة،'],accent:['essential.','في كل اختيار.'],description:['Explore a curated visual collection of everyday nutrition categories, from vitamins to supplements.','استكشف مجموعات التغذية اليومية، من الفيتامينات إلى المكملات الغذائية، وتعرف على التفاصيل.'],cta:['Discover the essentials','اكتشف الأساسيات'],href:'#discover'},
 {eyebrow:['FIND YOUR RHYTHM','اكتشف روتينك'],title:['Every choice','كل اختيار'],accent:['matters.','له معنى.'],description:['Make room for the information that matters. Discover the products, compare their details and find your next step.','أفسح مساحة للمعلومات التي تهمك. اكتشف المنتجات وقارن تفاصيلها وحدد خطوتك التالية.'],cta:['Explore your routine','استكشف روتينك'],href:'#routine'}
];
const duration=9000,reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let activeSlide=0,manualPause=reducedMotion.matches,hoverPaused=false,focusPaused=false,inView=true,slideTimer;
function bilingual(el,pair){el.dataset.en=pair[0];el.dataset.ar=pair[1];el.textContent=pair[locale==='ar'?1:0]}
function resetSlideTimer(){
 clearTimeout(slideTimer);
 const isPaused=manualPause||hoverPaused||focusPaused||!inView||document.hidden;
 hero.classList.toggle('paused',isPaused);
 const progress=slideButtons[activeSlide].querySelector('.slide-progress');
 progress.style.animation='none';void progress.offsetWidth;progress.style.animation='';
 if(!isPaused)slideTimer=setTimeout(()=>showSlide(activeSlide+1),duration);
}
function updateSlideLabels(){document.querySelector('#heroPrev').setAttribute('aria-label',locale==='ar'?'الشريحة السابقة':'Previous slide');document.querySelector('#heroNext').setAttribute('aria-label',locale==='ar'?'الشريحة التالية':'Next slide');pauseButton.setAttribute('aria-label',manualPause?(locale==='ar'?'تشغيل السلايدر':'Play slideshow'):(locale==='ar'?'إيقاف السلايدر مؤقتًا':'Pause slideshow'));document.querySelector('#pauseIcon').textContent=manualPause?'▶':'Ⅱ'}
function showSlide(index,animate=true){
 activeSlide=(index+slides.length)%slides.length;
 const slide=slides[activeSlide];
 slideArts.forEach((art,i)=>art.classList.toggle('active',i===activeSlide));
 slideButtons.forEach((btn,i)=>{btn.classList.toggle('active',i===activeSlide);btn.setAttribute('aria-pressed',String(i===activeSlide))});
 hero.classList.toggle('light-slide',activeSlide===1);hero.classList.toggle('magenta-slide',activeSlide===2);
 bilingual(document.querySelector('#heroEyebrow'),slide.eyebrow);bilingual(document.querySelector('#heroTitle'),slide.title);bilingual(document.querySelector('#heroAccent'),slide.accent);bilingual(document.querySelector('#heroDescription'),slide.description);bilingual(document.querySelector('#heroCta'),slide.cta);document.querySelector('#heroCta').href=slide.href;
 if(animate){heroCopy.classList.remove('copy-in');void heroCopy.offsetWidth;heroCopy.classList.add('copy-in')}
 updateSlideLabels();resetSlideTimer();
}
slideButtons.forEach(btn=>btn.addEventListener('click',()=>showSlide(Number(btn.dataset.slide))));
document.querySelector('#heroPrev').addEventListener('click',()=>showSlide(activeSlide-1));
document.querySelector('#heroNext').addEventListener('click',()=>showSlide(activeSlide+1));
pauseButton.addEventListener('click',()=>{manualPause=!manualPause;if(!manualPause){focusPaused=false;hoverPaused=false}updateSlideLabels();resetSlideTimer()});
hero.querySelector('.slider-deck').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hoverPaused=true;resetSlideTimer()}});
hero.querySelector('.slider-deck').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hoverPaused=false;resetSlideTimer()}});
hero.addEventListener('focusin',()=>{focusPaused=true;resetSlideTimer()});
hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){focusPaused=false;resetSlideTimer()}});
hero.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();let dir=e.key==='ArrowRight'?1:-1;if(locale==='ar')dir*=-1;showSlide(activeSlide+dir)}});
let startTouch=null;
hero.addEventListener('touchstart',e=>{startTouch={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
hero.addEventListener('touchend',e=>{if(!startTouch)return;const dx=e.changedTouches[0].clientX-startTouch.x,dy=e.changedTouches[0].clientY-startTouch.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)showSlide(activeSlide+(dx<0?1:-1)*(locale==='ar'?-1:1));startTouch=null},{passive:true});
document.addEventListener('visibilitychange',resetSlideTimer);
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;resetSlideTimer()},{threshold:.25}).observe(hero);
reducedMotion.addEventListener('change',e=>{if(e.matches){manualPause=true;updateSlideLabels();resetSlideTimer()}});
showSlide(0,false);

// Discovery cards activate the matching existing category rather than a dummy store route.
document.querySelectorAll('[data-category-link]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelector('[data-filter="'+btn.dataset.categoryLink+'"]').click();
 document.querySelector('#collection').scrollIntoView({behavior:reducedMotion.matches?'auto':'smooth'});
}));

// Local, editorial topic selector. No recommendation or invented product claims.
const routineTopics=[
 [['Start with the label','ابدأ بقراءة الملصق'],['Look for the ingredient list, serving information, directions and any warnings on the product label.','راجع قائمة المكونات ومعلومات الحصة وطريقة الاستخدام والتحذيرات على ملصق المنتج.']],
 [['Keep your questions together','احتفظ بأسئلتك في مكان واحد'],['Note the product details you want to discuss with a healthcare professional, and keep the labels accessible.','دوّن تفاصيل المنتجات التي تريد مناقشتها مع مختص، واحتفظ بالملصقات في مكان يسهل الرجوع إليه.']],
 [['Compare the actual information','قارن المعلومات الفعلية'],['Review the contents, directions, warnings and package details. The final store will display the approved product information.','راجع المكونات وطريقة الاستخدام والتحذيرات وتفاصيل العبوة. سيعرض المتجر النهائي معلومات المنتجات المعتمدة.']]
];
let routineTopic=0;
function showRoutine(i){routineTopic=i;document.querySelectorAll('[data-routine]').forEach(btn=>{let chosen=Number(btn.dataset.routine)===i;btn.classList.toggle('active',chosen);btn.setAttribute('aria-pressed',String(chosen))});const answer=document.querySelector('#routineAnswer');bilingual(answer.querySelector('h3'),routineTopics[i][0]);bilingual(answer.querySelector('p'),routineTopics[i][1])}
document.querySelectorAll('[data-routine]').forEach(btn=>btn.addEventListener('click',()=>showRoutine(Number(btn.dataset.routine))));

// Three readable, bilingual educational guides. The articles describe labels and shopping, not treatment.
const articles=[
 {title:['How to read a supplement label','كيف تقرأ ملصق المكمل الغذائي؟'],body:[['Start by finding the product name and ingredient list. Look for serving information, directions, and any warnings or storage instructions.','ابدأ بالبحث عن اسم المنتج وقائمة المكونات. ثم راجع معلومات الحصة وطريقة الاستخدام والتحذيرات وتعليمات التخزين.'],['Keep the label or a photo handy when asking a healthcare professional about the product.','احتفظ بالملصق أو بصورة منه عندما تسأل مختصًا صحيًا عن المنتج.']]},
 {title:['Organize your everyday routine','نظّم روتينك اليومي'],body:[['Create a simple note of the products you already use, their labels, and the questions you want to ask about them.','أنشئ ملاحظة بسيطة بالمنتجات التي تستخدمها بالفعل وملصقاتها والأسئلة التي تريد طرحها عنها.'],['Keep product information in a place where you can easily find it, and refer to approved directions rather than relying on memory.','احتفظ بمعلومات المنتجات في مكان يسهل الرجوع إليه، واعتمد على التعليمات المعتمدة بدلًا من الذاكرة.']]},
 {title:['Comparing products thoughtfully','مقارنة المنتجات بوعي'],body:[['Start with the same type of product, then compare the ingredient information, package quantity and directions. Packaging alone does not tell you everything about a product.','ابدأ بمقارنة منتجات من نفس النوع، ثم راجع معلومات المكونات وكمية العبوة وطريقة الاستخدام. شكل العبوة وحده لا يوضح كل تفاصيل المنتج.'],['When official products become available, their individual pages will contain approved descriptions and information to help you explore the range.','عند إتاحة المنتجات الرسمية، ستحتوي صفحاتها على الأوصاف والمعلومات المعتمدة لمساعدتك في استكشاف المجموعة.']]}
];
const articleDialog=document.querySelector('#articleDialog');
let currentArticle=0,articleFocus=null;
function renderArticle(){const article=articles[currentArticle];document.querySelector('#articleTitle').textContent=article.title[locale==='ar'?1:0];const body=document.querySelector('#articleBody');body.replaceChildren();article.body.forEach(pair=>{const p=document.createElement('p');p.textContent=pair[locale==='ar'?1:0];body.append(p)})}
document.querySelectorAll('[data-article]').forEach(btn=>btn.addEventListener('click',()=>{currentArticle=Number(btn.dataset.article);articleFocus=btn;renderArticle();articleDialog.showModal()}));
document.querySelector('#closeArticle').addEventListener('click',()=>articleDialog.close());document.querySelector('#articleDone').addEventListener('click',()=>articleDialog.close());articleDialog.addEventListener('click',e=>{if(e.target===articleDialog)articleDialog.close()});articleDialog.addEventListener('close',()=>articleFocus?.focus());
// Original language listener runs first; update the dynamic UI using the new locale.
[langButton,footerLang].forEach(btn=>btn.addEventListener('click',()=>{updateSlideLabels();showRoutine(routineTopic);if(articleDialog.open)renderArticle()}));

// Context-sensitive floating navigation and restrained scroll parallax.
const floatingNav=document.querySelector('.nav'),signatureSection=document.querySelector('#signature'),signatureImage=document.querySelector('#signatureImage');
const darkSections=new Set(['story','journey','signature']);
let scrollFrame=0;
function applyScrollPresentation(){
 scrollFrame=0;
 const mark=floatingNav.getBoundingClientRect().bottom+8;
 const region=[...document.querySelectorAll('main>section,main>.ribbon,footer')].find(el=>{const b=el.getBoundingClientRect();return b.top<=mark&&b.bottom>mark});
 const dark=region?.id==='home'?!hero.classList.contains('light-slide'):region?.classList.contains('ribbon')||region?.tagName==='FOOTER'||darkSections.has(region?.id);
 floatingNav.classList.toggle('nav-light',Boolean(region&&!dark));
 if(!reducedMotion.matches){
   const rect=signatureSection.getBoundingClientRect();
   if(rect.bottom>0&&rect.top<window.innerHeight){
      const shift=Math.max(-25,Math.min(25,(rect.top+rect.height/2-window.innerHeight/2)*-.065));
      signatureSection.style.setProperty('--signature-shift',shift.toFixed(1)+'px');
   }
 }else signatureSection.style.setProperty('--signature-shift','0px');
}
function requestScrollPresentation(){if(!scrollFrame)scrollFrame=requestAnimationFrame(applyScrollPresentation)}
window.addEventListener('scroll',requestScrollPresentation,{passive:true});window.addEventListener('resize',requestScrollPresentation);new MutationObserver(requestScrollPresentation).observe(hero,{attributes:true,attributeFilter:['class']});reducedMotion.addEventListener('change',requestScrollPresentation);requestScrollPresentation();

// Product information hotspots share state with the panel controls.
const hotspotTopics=[
 {name:['Packaging','العبوة'],title:['Start with the packaging.','ابدأ بالتعرف على العبوة.'],body:['Inspect the product name, package size, storage instructions and expiry information before choosing a product.','راجع اسم المنتج وحجم العبوة وتعليمات التخزين وتاريخ الصلاحية قبل اختيار المنتج.'],points:[['Product name','اسم المنتج'],['Package size','حجم العبوة'],['Storage information','معلومات التخزين']]},
 {name:['Ingredients','المكونات'],title:['Look beyond the label design.','تعرف على ما وراء تصميم الملصق.'],body:['Review the approved ingredient list and serving information. The final composition will appear on the official product page when available.','راجع قائمة المكونات المعتمدة ومعلومات الحصة. سيظهر التركيب النهائي على صفحة المنتج الرسمية عند إتاحتها.'],points:[['Approved ingredients','المكونات المعتمدة'],['Serving information','معلومات الحصة'],['Other listed contents','المحتويات الأخرى المذكورة']]},
 {name:['Directions and warnings','طريقة الاستخدام والتحذيرات'],title:['Read the important information.','اقرأ المعلومات المهمة.'],body:['Refer to the approved directions and warnings supplied with the product. Discuss suitability with an appropriate healthcare professional when needed.','ارجع إلى تعليمات الاستخدام والتحذيرات المعتمدة المرفقة بالمنتج، وناقش مدى ملاءمته مع مختص صحي عند الحاجة.'],points:[['Approved directions','طريقة الاستخدام المعتمدة'],['Warnings and precautions','التحذيرات والاحتياطات'],['Suitability information','معلومات الملاءمة']]}
];
const stage=document.querySelector('#showcaseStage'),detail=document.querySelector('#showcaseDetail');
let activeHotspot=0;
function showHotspot(index){
 activeHotspot=index;
 const topic=hotspotTopics[index];
 document.querySelectorAll('[data-hotspot]').forEach(btn=>{const active=Number(btn.dataset.hotspot)===index;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));if(btn.classList.contains('hotspot'))btn.setAttribute('aria-label',hotspotTopics[Number(btn.dataset.hotspot)].name[locale==='ar'?1:0])});
 bilingual(detail.querySelector('h3'),topic.title);bilingual(detail.querySelector('p'),topic.body);
 detail.querySelectorAll('li').forEach((li,i)=>bilingual(li,topic.points[i]));
}
document.querySelectorAll('[data-hotspot]').forEach(btn=>btn.addEventListener('click',()=>showHotspot(Number(btn.dataset.hotspot))));
stage.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reducedMotion.matches)return;
 const rect=stage.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
 stage.style.setProperty('--tilt-x',(x*9).toFixed(1)+'px');stage.style.setProperty('--tilt-y',(y*9).toFixed(1)+'px')
});
stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--tilt-x','0px');stage.style.setProperty('--tilt-y','0px')});
[langButton,footerLang].forEach(btn=>btn.addEventListener('click',()=>{showHotspot(activeHotspot);document.querySelectorAll('[data-alt-en][data-alt-ar]').forEach(img=>img.alt=img.dataset[locale==='ar'?'altAr':'altEn']);requestScrollPresentation()}));
showHotspot(0);
