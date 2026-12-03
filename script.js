const WHATSAPP_NUMBER = '919701518667';
const fleet = [{name:'5-Seater',models:['Baleno','Swift Dzire','Swift','Tata Altroz','Brezza'],desc:'12 hours: ₹1,200 • 24 hours: ₹2,000',extension:'₹200/hour'},{name:'6/7-Seater',models:['Ertiga','Innova Crysta','XL6 (6-seater)'],desc:'12 hours: ₹1,500 • 24 hours: ₹3,000',extension:'₹300/hour'}];
const car = document.querySelector('#car'); fleet.forEach(c=>{const group=document.createElement('optgroup');group.label=c.name;group.append(new Option(c.name+' — Any model',c.name));c.models.forEach(m=>group.append(new Option(m,m)));car.append(group);});
const filters=document.querySelector('#filters'), cards=document.querySelector('#cars');
const slugs=['baleno','dzire','swift','altroz','brezza','ertiga','innova','xl6'];
const modelNames=fleet.flatMap(c=>c.models);
function render(category){cards.replaceChildren();fleet.filter(c=>category==='All'||c.name===category).forEach(c=>c.models.forEach(m=>{const a=document.createElement('article');const slug=slugs[modelNames.indexOf(m)];const seats=m.startsWith('XL6')?6:c.name==='5-Seater'?5:7;a.innerHTML=`<div class="car-art"><img src="cars/${slug}.svg" alt="Illustrative ${m} vehicle" loading="lazy" width="640" height="340"><span class="image-tag">REPRESENTATIVE</span></div><div class="model-info"><small>${seats} SEATS · PETROL</small><h3>${m}</h3><div class="price-grid"><span><small>12 hours</small><strong>${c.name==='5-Seater'?'₹1,200':'₹1,500'}</strong></span><span><small>24 hours</small><strong>${c.name==='5-Seater'?'₹2,000':'₹3,000'}</strong></span></div><p class="muted">Extension: ${c.extension}</p><button class="btn" type="button">Select this car →</button></div>`;a.querySelector('button').onclick=()=>{car.value=m;invalidateReview();document.querySelector('#booking').scrollIntoView();};cards.append(a);}));cards.scrollLeft=0;document.querySelector('#fleet-count').textContent=cards.children.length+' models';}
function moveFleet(dir){const first=cards.firstElementChild;if(first)cards.scrollBy({left:dir*(first.getBoundingClientRect().width+16),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
document.querySelector('#prev-car').onclick=()=>moveFleet(-1);document.querySelector('#next-car').onclick=()=>moveFleet(1);
['All',...fleet.map(c=>c.name)].forEach(n=>{const b=document.createElement('button');b.textContent=n;b.setAttribute('aria-pressed',n==='All');b.onclick=()=>{[...filters.children].forEach(x=>x.setAttribute('aria-pressed',x===b));render(n);};filters.append(b);});render('All');
const form=document.querySelector('#book'), status=document.querySelector('#status');
function localNow(){const d=new Date();return new Date(d.getTime()+330*60000).toISOString().slice(0,16)}
function calculateReturn(pickup,hours){const start=Date.parse(pickup+'+05:30');if(!Number.isFinite(start)||!validHours(hours))return '';const end=new Date(start+(hours*60+330)*60000);return Number.isFinite(end.getTime())&&end.getUTCFullYear()<=9999?end.toISOString().slice(0,16):'';}
function validHours(hours){return Number.isSafeInteger(hours)&&(hours===12||(hours>=24&&hours%24===0));}
function rentalHours(){return form.duration.value==='custom'?Number(form.customDays.value)*24:Number(form.duration.value);}
function syncDuration(){const custom=form.duration.value==='custom';document.querySelector('#custom-duration').hidden=!custom;form.customDays.disabled=!custom;form.customDays.required=custom;updateReturn();}
function pickupValue(){return form.pickupDate.value && form.pickupHour.value!=="" ? form.pickupDate.value+"T"+form.pickupHour.value+":00" : "";}
function formatDateTime(value){const [date,time]=value.split('T');const [h,m]=time.split(':');const hour=Number(h);return `${date} ${hour%12||12} ${hour<12?'AM':'PM'}`;}
function formatDuration(hours){const days=Number(hours)/24;return `${days} ${days<=1?'day':'days'}`;}
function updateReturn(){const result=calculateReturn(pickupValue(),rentalHours());document.querySelector('#return-preview').textContent=result?formatDateTime(result):'Select pickup date and time';return result;}
form.pickupDate.min=localNow().slice(0,10);form.pickupDate.addEventListener('input',updateReturn);form.pickupHour.addEventListener('change',updateReturn);form.duration.addEventListener('change',syncDuration);form.customDays.addEventListener('input',updateReturn);syncDuration();
const review=document.querySelector('#review'), confirmBooking=document.querySelector('#confirm-booking');
const accept=document.querySelector('#accept-terms');let bookingUrl='';
document.querySelector('#modal-terms-content').innerHTML=document.querySelector('#terms ol').outerHTML+document.querySelector('#terms .notice').outerHTML;
accept.addEventListener('change',()=>{confirmBooking.disabled=!accept.checked||!bookingUrl;});
document.querySelector('#close-review').onclick=()=>review.close();
review.addEventListener('click',e=>{if(e.target===review){const r=review.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)review.close();}});
const rates={'5-Seater':{half:1200,daily:2000},'6/7-Seater':{half:1500,daily:3000}};
const money=n=>'₹'+n.toLocaleString('en-IN');
function estimateRental(category,hours){const rate=rates[category];if(!rate||!validHours(hours))return null;return hours===12?rate.half:rate.daily*hours/24;}
function invalidateReview(){if(review.open)review.close();bookingUrl='';accept.checked=false;confirmBooking.disabled=true;status.textContent='';}
form.addEventListener('input',invalidateReview);form.addEventListener('change',invalidateReview);
document.querySelector('#edit-booking').onclick=()=>{invalidateReview();form.scrollIntoView({block:'center'});form.elements.namedItem('name').focus({preventScroll:true});};
form.onsubmit=e=>{e.preventDefault();invalidateReview();const drop=updateReturn();if(!drop||Date.parse(pickupValue()+'+05:30')<Date.now()){status.textContent='Choose a future pickup and a valid rental duration.';return;}const data=new FormData(form);const hours=rentalHours(), preference=data.get('car'), category=fleet.find(c=>c.name===preference||c.models.includes(preference))?.name, total=estimateRental(category,hours);if(total===null){status.textContent='Select a car category and valid duration.';return;}
const reference='AMZ-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)).slice(0,12).toUpperCase();
const rows=[['Enquiry reference',reference],['Name',data.get('name')],['Age',data.get('age')],['Phone',data.get('phone')],['Car',preference===category?category:preference+' — '+category],['Pickup (IST)',formatDateTime(pickupValue())],['Duration',formatDuration(hours)],['Return (IST)',formatDateTime(drop)]];
const details=document.querySelector('#review-details');details.replaceChildren();for(const [label,value] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;details.append(dt,dd);}
document.querySelector('#estimate').textContent=money(total);document.querySelector('#rate-breakdown').textContent=hours===12?'12-hour rental':`${formatDuration(hours)} × ${money(rates[category].daily)}/day`;
document.querySelector('#advance').textContent=money(total/2);document.querySelector('#balance').textContent=money(total/2);
const message=['Hello Amaze Car Rentals! I would like to book a self-drive rental.',...rows.map(([k,v])=>`${k}: ${v}`),'Estimated rental price: '+money(total),'Booking advance (50%): '+money(total/2),'Remaining rental balance: '+money(total/2),'Unlimited kilometres; office pickup only.','Security and payment arrangements to be discussed.','I have read and agree to the rental terms.','Please confirm availability, final pricing and terms.'].join('\n');
bookingUrl='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(message);review.showModal();document.querySelector('#review-title').focus({preventScroll:true});};
confirmBooking.addEventListener('click',e=>{if(!accept.checked||!bookingUrl||!review.open||!form.reportValidity()||Date.parse(pickupValue()+'+05:30')<Date.now()){e.preventDefault();invalidateReview();status.textContent='Please review your booking again with a valid future pickup.';return;}window.location.href=bookingUrl;});
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');});document.querySelector('#year').textContent=new Date().getFullYear();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:0.08});document.querySelectorAll('main section:not(.hero)').forEach(el=>{el.classList.add('reveal');observer.observe(el);});}

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let pending=false;window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{document.querySelector('.art').style.setProperty('--parallax',Math.min(window.scrollY*.12,55)+'px');pending=false;});}},{passive:true});}
