import { DATA } from './data/siteData.js';
import { BRAND_LOGO } from './data/brandLogo.js';

export function initLegacyApp() {
document.querySelectorAll('[data-brand-logo]').forEach(img => img.src = BRAND_LOGO);
let favicon = document.querySelector('link[rel="icon"][data-app-favicon]');
if (!favicon) {
  favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.setAttribute('data-app-favicon', '');
  document.head.appendChild(favicon);
}
favicon.href = BRAND_LOGO;

const app = document.getElementById('app');
const money = v => v;
const qs = s => document.querySelector(s);
const qsa = s => [...document.querySelectorAll(s)];
const escapeHtml = str => String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const routeParts = () => location.hash.replace(/^#/,'').split('?')[0].split('/').filter(Boolean);
const queryParams = () => new URLSearchParams((location.hash.split('?')[1]||''));

function iconFor(group){
  const map = {
    "Heart & Circulation":"♡","Hormones & Metabolism":"◌","Men’s Health":"♂","Women’s Health":"♀",
    "Brain & Neurological Health":"⌁","Digestive Health":"≈","Kidney & Urinary Health":"◇",
    "Joint, Bone & Muscular Health":"✦","Sexual & Reproductive Health":"∞","Skin, Hair & Immunity":"✧",
    "Preventive & Lifestyle Screening":"✓","Travel & Occupational Health":"✈"
  };
  return map[group] || "•";
}
function serviceCard(item,type){
  const detailHash = `#detail/${type}/${item.slug}`;
  let meta = '';
  if(type==='health') meta = `<span class="pill">${item.duration}</span><span class="pill">${item.result}</span><span class="pill green">${item.member}</span>`;
  if(type==='imaging') meta = `<span class="pill">${item.category}</span><span class="pill">${item.area}</span><span class="pill gold">${item.referral}</span>`;
  if(type==='blood') meta = `<span class="pill">Results ${item.result}</span><span class="pill">Fasting: ${item.fasting}</span>`;
  const desc = type==='health'
    ? `A structured ${item.group.toLowerCase()} assessment designed to support clearer next steps and appropriate follow-up.`
    : type==='imaging'
      ? `${item.category} service for the ${item.area.toLowerCase()} pathway, subject to referral and clinical suitability requirements.`
      : item.desc;
  return `<article class="card service-card">
    <div class="card-icon">${type==='imaging'?'◉':type==='blood'?'◍':iconFor(item.group)}</div>
    <h3>${escapeHtml(item.name)}</h3>
    <p>${escapeHtml(desc)}</p>
    <div class="service-meta">${meta}</div>
    <div style="margin-top:auto">
      <strong style="font-size:1.25rem;color:var(--navy)">${item.price}</strong>
      <div class="card-actions">
        <a class="btn btn-outline" href="${detailHash}">View Details</a>
        <a class="btn btn-primary" href="#book?service=${encodeURIComponent(item.name)}">Book</a>
      </div>
    </div>
  </article>`;
}
function home(){
  app.innerHTML = `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">Private health, made personal</span>
        <h1>Understand your health. Choose your next step.</h1>
        <p class="lead">Explore men’s and women’s health, 60 structured health checks, private blood tests, diagnostic imaging, specialist procedures and three levels of ongoing health management.</p>
        <div class="hero-search">
          <input id="homeSearch" aria-label="Search services" placeholder="Search a health check, scan, test or concern">
          <button class="btn btn-gold" onclick="homeSearch()">Search Services</button>
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#book">Book an Appointment</a>
          <a class="btn btn-outline" href="#plans">Compare Memberships</a>
        </div>
        <div class="trust-row"><span>Transparent pathways</span><span>Secure booking</span><span>Clinically reviewed before launch</span></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-shell">
          <div class="medical-illustration">
            <div class="device">
              <div class="device-top"></div>
              <div class="video-scene">
                <div class="person patient"></div><div class="person doctor"></div>
              </div>
              <div class="pulse">
                <svg viewBox="0 0 300 60"><polyline points="0,30 70,30 88,13 105,47 125,30 300,30" fill="none" stroke="#c5a05a" stroke-width="5"/></svg>
              </div>
            </div>
          </div>
        </div>
        <div class="floating-card float-one">60 health-check pathways</div>
        <div class="floating-card float-two">Online • Clinic • Partner imaging</div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Choose your pathway</span><h2>Care organised around the way patients search</h2></div><p>Start by gender, health goal, service, scan, membership or location. Every route connects to booking and payment.</p></div>
      <div class="grid grid-4">
        ${pathCard('♂','Full Men’s Health','Hormones, prostate, sexual health, fertility, heart health and preventive screening.','#mens')}
        ${pathCard('♀','Full Women’s Health','Hormones, menstrual health, fertility, breast health and preventive screening.','#womens')}
        ${pathCard('✓','60 Health Checks','Search 12 health categories and open a dedicated page for every assessment.','#health-checks')}
        ${pathCard('◉','Imaging & Procedures','MRI, CT, ultrasound, cardiac investigations and specialist procedures.','#imaging')}
      </div>
    </div>
  </section>

  <section class="section section-ivory">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Ongoing health management</span><h2>Three memberships. One connected pathway.</h2></div><a class="btn btn-outline" href="#plans">Compare all benefits</a></div>
      <div class="grid grid-3">${DATA.plans.map((p,i)=>planCard(p,i===1)).join('')}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Popular services</span><h2>Start with the services patients look for most</h2></div><a class="btn btn-outline" href="#services">View all services</a></div>
      <div class="directory-results">
        ${DATA.healthChecks.slice(0,3).map(x=>serviceCard(x,'health')).join('')}
        ${DATA.bloodTests.slice(0,2).map(x=>serviceCard(x,'blood')).join('')}
        ${DATA.imaging.slice(0,1).map(x=>serviceCard(x,'imaging')).join('')}
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Patient trust & safety</span><h2>Know who is providing your care and what happens next</h2></div><p>Before launch, every regulated detail should be verified and published clearly rather than implied.</p></div>
      <div class="trust-grid">
        <article class="trust-tile"><span class="status-chip">TO CONFIRM</span><strong>CQC / regulated-provider status</strong><p>Display the legal provider name, registration status and location coverage once verified.</p></article>
        <article class="trust-tile"><span class="status-chip">TO CONFIRM</span><strong>Clinician credentials</strong><p>Publish named clinicians, professional registration, role, specialty and profile information.</p></article>
        <article class="trust-tile"><span class="status-chip">TO CONFIRM</span><strong>Diagnostic partners</strong><p>Identify which scans, tests or procedures are delivered by approved partner providers and where.</p></article>
        <article class="trust-tile"><span class="status-chip">TO CONFIRM</span><strong>Insurance & self-pay</strong><p>Explain direct billing, reimbursement and insurer-authorisation routes alongside card, wallet and Klarna options.</p></article>
      </div>
      <div class="card-actions" style="margin-top:22px"><a class="btn btn-primary" href="#patient-info">Read Patient Information</a><a class="btn btn-outline" href="#legal">Privacy & Booking Terms</a></div>
    </div>
  </section>

  <section class="section section-navy">
    <div class="container">
      <div class="banner">
        <div><span class="eyebrow" style="color:var(--gold-2)">Private GP</span><h2>Speak privately with a GP from home, work or while travelling</h2><p>Book a suitable video consultation, review results or continue a health-management plan. Prescriptions and referrals are considered only where clinically appropriate.</p></div>
        <a class="btn btn-gold" href="#online-doctor">View Online Doctor</a>
      </div>
      <div class="stat-row">
        <div class="stat"><strong>60</strong><span>health-check pathways</span></div>
        <div class="stat"><strong>3</strong><span>membership levels</span></div>
        <div class="stat"><strong>1</strong><span>connected booking journey</span></div>
        <div class="stat"><strong>100%</strong><span>responsive front-end preview</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">How it works</span><h2>From search to confirmed appointment</h2></div></div>
      <div class="grid grid-4">
        ${stepCard('01','Choose a route','Search by concern, service, membership or location.')}
        ${stepCard('02','Review the service','See inclusions, preparation, price and membership coverage.')}
        ${stepCard('03','Book and pay','Select a suitable appointment and complete secure checkout.')}
        ${stepCard('04','Receive next steps','Get confirmation, preparation information and follow-up guidance.')}
      </div>
    </div>
  </section>`;
}

function paymentBadges(compact=false){
  return `<div class="payment-methods" aria-label="Payment methods">
    <span class="payment-method">Card</span>
    <span class="payment-method">Apple Pay</span>
    <span class="payment-method">Google Pay</span>
    <span class="payment-method klarna">Klarna</span>
  </div>${compact?'':`<div class="payment-note">Klarna is shown as an available checkout option in this preview. Live availability is subject to merchant configuration, service eligibility and Klarna approval.</div>`}`;
}

function pathCard(icon,title,text,href){
  return `<article class="card path-card"><div class="card-icon">${icon}</div><h3>${title}</h3><p>${text}</p><div class="card-actions"><a class="btn btn-outline" href="${href}">Explore</a><a class="btn btn-primary" href="#book">Book</a></div></article>`;
}
function stepCard(n,title,text){return `<article class="card"><div class="eyebrow">${n}</div><h3>${title}</h3><p>${text}</p></article>`}
function planCard(p,featured=false){
  return `<article class="card plan-card ${featured?'featured':''}">
    <span class="pill gold">${p.tag}</span><h3 style="margin-top:14px">${p.name}</h3><p>${p.summary}</p>
    <div class="price">${p.monthly}<small>/month</small></div><div style="color:var(--muted)">or ${p.annual} annually</div>
    <ul class="feature-list">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
    <div class="card-actions"><a class="btn btn-primary" href="#book?route=join&plan=${encodeURIComponent(p.name)}">Choose Plan</a><a class="btn btn-outline" href="#plans">Compare</a></div>
    ${paymentBadges(true)}
  </article>`;
}
function genderSource(type,slug){
  if(type==='health') return DATA.healthChecks.find(x=>x.slug===slug);
  if(type==='blood') return DATA.bloodTests.find(x=>x.slug===slug);
  if(type==='imaging') return DATA.imaging.find(x=>x.slug===slug);
  return null;
}
function genderPathwayCard(p,kind,index){
  const item=genderSource(p.type,p.slug);
  if(!item)return '';
  const accent=kind==='mens'?'#0d2a4f':'#a95f73';
  const serviceLabel=p.type==='blood'?'Blood test':p.type==='imaging'?'Imaging':'Health assessment';
  const detail=`#detail/${p.type}/${p.slug}`;
  return `<article class="card gender-path-card ${index===0?'featured':''}" style="--gender-accent:${accent}">
    <div class="gender-card-head"><div class="gender-card-icon">${p.icon}</div><span class="pill ${p.badge==='Most popular'?'gold':''}">${p.badge}</span></div>
    <h3>${p.title}</h3><p>${p.text}</p>
    <div class="gender-card-meta"><span class="pill">${serviceLabel}</span>${item.result?`<span class="pill">Results ${item.result}</span>`:''}${item.referral?`<span class="pill">${item.referral}</span>`:''}</div>
    <div class="gender-card-price">${item.price}<small> preview price</small></div>
    <div class="card-actions"><a class="btn btn-outline" href="${detail}">View Details</a><a class="btn btn-primary" href="#book?service=${encodeURIComponent(item.name)}">Book Now</a></div>
  </article>`;
}
function simpleHub(kind){
  const pages={
    mens:{
      eyebrow:"Men’s Health",
      title:"Private men’s health made easier to act on",
      intro:"Choose from 12 focused men’s health pathways covering prevention, hormones, prostate health, sexual health, fertility, heart health, metabolism and targeted imaging.",
      accent:'#0d2a4f',
      consultation:'Men’s Health Consultation',
      pathways:[
        {type:'health',slug:'men-s-complete-health-screen',icon:'♂',badge:'Most popular',title:'Complete Men’s Health Check',text:'A broad starting point for men who want a structured overview of key health risks and next steps.'},
        {type:'health',slug:'testosterone-screen',icon:'◌',badge:'Popular',title:'Testosterone & Hormone Health',text:'For men wanting a focused review of testosterone-related concerns alongside appropriate clinical assessment.'},
        {type:'health',slug:'prostate-health-screen',icon:'◇',badge:'Age 40+ interest',title:'Prostate Health Check',text:'A structured prostate-health pathway with clear guidance on testing, review and when further assessment may be appropriate.'},
        {type:'health',slug:'male-fertility-screen',icon:'◎',badge:'Fertility',title:'Male Fertility Assessment',text:'A private pathway for men seeking an initial fertility review and a clear route into further testing when indicated.'},
        {type:'health',slug:'erectile-health-assessment',icon:'♡',badge:'Discreet',title:'Erectile & Sexual Function',text:'Confidential assessment for erectile-health concerns, with attention to general health and appropriate follow-up.'},
        {type:'health',slug:'sexual-health-screen',icon:'✓',badge:'Private',title:'Sexual Health Screen',text:'A discreet sexual-health pathway for people who want testing, advice and clear follow-up options.'},
        {type:'health',slug:'sti-screening',icon:'✦',badge:'Discreet',title:'STI Screening',text:'Private STI screening with the test and results pathway explained before booking.'},
        {type:'health',slug:'cardiovascular-risk-screen',icon:'♥',badge:'Prevention',title:'Heart & Cardiovascular Risk',text:'A preventive assessment focused on cardiovascular risk factors and whether additional testing may be useful.'},
        {type:'health',slug:'metabolic-health-screen',icon:'↗',badge:'Energy & weight',title:'Metabolic Health & Weight',text:'Review metabolic health markers relevant to weight, energy and longer-term cardiovascular risk.'},
        {type:'health',slug:'sleep-health-screen',icon:'☾',badge:'Sleep',title:'Sleep, Energy & Fatigue',text:'A structured starting point for sleep or persistent-fatigue concerns, with further investigation guided by assessment.'},
        {type:'health',slug:'hair-loss-screen',icon:'✧',badge:'Hair health',title:'Hair Loss & Nutritional Review',text:'An assessment pathway for hair-loss concerns that may include relevant health, hormone or nutritional factors.'},
        {type:'imaging',slug:'testicular-ultrasound',icon:'◉',badge:'Imaging',title:'Testicular Ultrasound',text:'Targeted ultrasound imaging for testicular concerns where clinically appropriate, with referral requirements shown clearly.'}
      ]
    },
    womens:{
      eyebrow:"Women’s Health",
      title:"Private women’s health for every life stage",
      intro:"Choose from 12 focused women’s health pathways spanning general screening, hormones, periods, menopause, fertility, pregnancy, breast health and targeted imaging.",
      accent:'#a95f73',
      consultation:'Women’s Health Consultation',
      pathways:[
        {type:'health',slug:'women-s-complete-health-screen',icon:'♀',badge:'Most popular',title:'Complete Women’s Health Check',text:'A broad starting assessment for women who want a structured overview of health risks, screening and next steps.'},
        {type:'health',slug:'female-hormone-screen',icon:'◌',badge:'Popular',title:'Female Hormone Health',text:'A focused pathway for hormone-related concerns, interpreted alongside symptoms, history and life stage.'},
        {type:'health',slug:'menstrual-health-assessment',icon:'◒',badge:'Periods',title:'Periods & Menstrual Health',text:'For cycle, bleeding or period-related concerns that need a clear clinical starting point and follow-up plan.'},
        {type:'blood',slug:'menopause-blood-panel',icon:'✦',badge:'Midlife',title:'Menopause Health & Blood Panel',text:'A menopause-focused blood-test pathway, with results considered alongside symptoms and clinical assessment.'},
        {type:'health',slug:'fertility-health-screen',icon:'◎',badge:'Fertility',title:'Female Fertility Assessment',text:'A private fertility-health pathway for women seeking an initial review and a route into appropriate testing.'},
        {type:'blood',slug:'fertility-hormone-panel',icon:'◇',badge:'Hormone testing',title:'Fertility Hormone Panel',text:'Selected reproductive hormone markers with timing and preparation requirements made clear before booking.'},
        {type:'health',slug:'breast-health-assessment',icon:'♡',badge:'Breast health',title:'Breast Health Assessment',text:'A structured breast-health pathway with escalation into suitable imaging or specialist review when clinically indicated.'},
        {type:'health',slug:'pregnancy-health-assessment',icon:'✧',badge:'Pregnancy',title:'Pregnancy Health Assessment',text:'A private assessment route for pregnancy-related health questions, subject to the service’s confirmed scope and eligibility.'},
        {type:'health',slug:'reproductive-hormone-screen',icon:'≈',badge:'Reproductive health',title:'Reproductive Hormone Screen',text:'A focused hormone screen for reproductive-health questions, interpreted in the context of symptoms and cycle timing.'},
        {type:'imaging',slug:'pelvic-ultrasound',icon:'◉',badge:'Imaging',title:'Pelvic Ultrasound',text:'Targeted pelvic imaging with direct-request or referral requirements clearly shown before booking.'},
        {type:'imaging',slug:'breast-ultrasound',icon:'◍',badge:'Imaging',title:'Breast Ultrasound',text:'Targeted breast ultrasound where clinically appropriate, with suitability and referral requirements reviewed first.'},
        {type:'imaging',slug:'mammography',icon:'▣',badge:'Imaging',title:'Mammography',text:'Breast imaging subject to eligibility and clinical suitability, with the correct booking pathway shown in advance.'}
      ]
    }
  };
  const cfg=pages[kind];
  app.innerHTML=`
  <section class="detail-hero gender-hero" style="--gender-accent:${cfg.accent}"><div class="container">
    <span class="eyebrow">${cfg.eyebrow} · 12 focused pathways</span>
    <h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">${cfg.title}</h1>
    <p class="lead">${cfg.intro}</p>
    <div class="hero-actions"><a class="btn btn-primary" href="#book?service=${encodeURIComponent(cfg.consultation)}">Book a ${cfg.eyebrow} Consultation</a><a class="btn btn-outline" href="#plans">Explore Health Plans</a></div>
    <div class="trust-row"><span>Private & discreet</span><span>Clear prices before payment</span><span>Tests + imaging pathways</span><span>Follow-up guidance</span></div>
    <div class="gender-choice-grid">
      <div class="gender-choice"><strong>Not sure what you need?</strong><p>Start with a consultation and choose the next step after clinical review.</p></div>
      <div class="gender-choice"><strong>Know the service?</strong><p>Open any pathway below, review the details and move directly into booking.</p></div>
      <div class="gender-choice"><strong>Want ongoing care?</strong><p>Compare Essential, Advanced and Premium health-management plans.</p></div>
    </div>
  </div></section>
  <section class="section"><div class="container">
    <div class="section-head"><div><span class="eyebrow">Choose your pathway</span><h2>12 popular ${cfg.eyebrow.toLowerCase()} services</h2></div><p>Each option connects to its service details and booking route. Final inclusions, suitability and prices must be confirmed before launch.</p></div>
    <div class="gender-path-grid">${cfg.pathways.map((p,i)=>genderPathwayCard(p,kind,i)).join('')}</div>
    <div class="gender-payment-band"><div><strong style="color:var(--navy)">Flexible checkout</strong><p>Card, Apple Pay, Google Pay and Klarna can be shown where the live service and patient are eligible.</p></div>${paymentBadges(true)}</div>
  </div></section>
  <section class="section section-ivory"><div class="container"><div class="banner gender-final-cta"><div><span class="eyebrow" style="color:var(--gold-2)">Need help choosing?</span><h2>Start with the right first appointment</h2><p>If you are unsure whether you need a consultation, blood test or scan, begin with a ${cfg.eyebrow.toLowerCase()} consultation rather than choosing a test by guesswork.</p></div><div class="hero-actions"><a class="btn btn-gold" href="#book?service=${encodeURIComponent(cfg.consultation)}">Book Consultation</a><a class="btn btn-outline" href="#health-checks">View All Health Checks</a></div></div></div></section>`;
}

function plansPage(){
 const compareRows = [
  ["Initial comprehensive consultation","Included","Included","Included"],
  ["Core annual health assessment","Included","Included","Included"],
  ["Core blood-test panel","Included","Included","Included"],
  ["Expanded blood screening","Member price","Included","Included"],
  ["Hormone and metabolic assessment","—","Included","Included"],
  ["Cardiovascular-risk review","Core","Expanded","Comprehensive"],
  ["Personal health report","Included","Included","Included"],
  ["Results-review consultation","1 annually","2 annually","Ongoing reviews"],
  ["Six-month progress review","—","Included","Included"],
  ["Selected ultrasound benefit","—","Member price","Selected inclusion"],
  ["MRI or CT pathway","Standard price","Member discount","Allowance / coordinated"],
  ["Specialist referral coordination","Standard pathway","Member support","Priority coordination"],
  ["Online GP benefit","Member rate","Selected inclusion","Selected inclusion"],
  ["Priority appointment access","—","Selected","Included"],
  ["Dedicated patient-care support","—","—","Included"],
  ["Lifestyle and prevention plan","Core","Personalised","Comprehensive"],
  ["Annual membership review","Included","Included","Included"]
 ];
 app.innerHTML = `
 <section class="detail-hero">
   <div class="container">
     <span class="eyebrow">Three-tier health management</span>
     <h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Choose a health plan that grows with your needs</h1>
     <p class="lead">From an essential annual health baseline to deeper optimisation and coordinated total-body support, our three plans create a clear ongoing health-management pathway.</p>
     <div class="hero-actions">
       <a class="btn btn-primary" href="#book?route=join">Join a Health Plan</a>
       <a class="btn btn-outline" href="#book?service=Health Plan Advice">Speak to a Health Adviser</a>
     </div>
   </div>
 </section>

 <section class="section plans-intro">
   <div class="container">
     <div class="section-head">
       <span class="eyebrow">Why choose ongoing health management?</span>
       <h2>More than a one-off health check</h2>
       <p>Membership helps organise screening, reviews and next steps into one structured journey rather than leaving patients to arrange disconnected tests and appointments.</p>
     </div>
     <div class="plan-reasons">
       <article class="reason-item"><div class="reason-icon">⌁</div><h3>Understand your baseline</h3><p>Bring important health markers together in one clear starting assessment.</p></article>
       <article class="reason-item"><div class="reason-icon">✓</div><h3>Monitor meaningful change</h3><p>Use planned reviews to follow progress and identify when further assessment may be appropriate.</p></article>
       <article class="reason-item"><div class="reason-icon">⚡</div><h3>Access a connected pathway</h3><p>Move more smoothly into blood tests, imaging, specialist review or follow-up when required.</p></article>
     </div>
   </div>
 </section>

 <section class="section">
   <div class="container">
     <div class="section-head" style="display:block;text-align:center;max-width:780px;margin-left:auto;margin-right:auto">
       <span class="eyebrow">Our health membership plans</span>
       <h2>Three levels of preventive and ongoing support</h2>
       <p>Choose monthly flexibility or annual membership. All prices and inclusions below remain placeholders until clinical and commercial approval.</p>
     </div>
     <div class="plan-controls">
       <div class="billing-switch" role="group" aria-label="Choose billing frequency">
         <button id="monthlyBilling" class="active" onclick="setBilling('monthly')">Pay monthly</button>
         <button id="annualBilling" onclick="setBilling('annual')">Pay annually</button>
       </div>
     </div>
     <div class="health-plan-grid">
       ${DATA.plans.map((p,i)=>`
       <article class="health-plan-card ${i===1?'featured':''}">
         <span class="plan-level">Plan ${i+1}</span>
         <h3>${p.name}</h3>
         <p>${p.summary}</p>
         <div class="plan-price" data-plan-price data-monthly="${p.monthly}" data-annual="${p.annual}">${p.monthly}<small>/month</small></div>
         <div class="annual-note" data-plan-note data-monthly-note="Billed monthly · terms to be confirmed" data-annual-note="One annual payment · saving to be confirmed">Billed monthly · terms to be confirmed</div>
         <ul class="feature-list">${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
         <a class="btn ${i===1?'btn-gold':'btn-primary'}" href="#book?route=join&plan=${encodeURIComponent(p.name)}">Choose ${i===0?'Essential':i===1?'Advanced':'Premium'}</a>
         <a class="btn btn-outline" href="#book?service=${encodeURIComponent(p.name+' Advice')}">Ask About This Plan</a>
         ${paymentBadges(true)}
       </article>`).join('')}
     </div>
     <p class="plan-microcopy">Services must be clinically appropriate. Membership does not guarantee unrestricted tests, scans, referrals or treatment.</p>
     <div class="plan-section-cta"><a class="btn btn-outline" href="#plan-comparison">Compare plan benefits below ↓</a></div>
   </div>
 </section>

 <section class="section assessment-process">
   <div class="container assessment-layout">
     <div>
       <span class="eyebrow">Your first year</span>
       <h2>How the health-management journey works</h2>
       <div class="process-list">
         <article class="process-step"><div class="process-number">1</div><h3>Initial consultation and health review</h3><p>Discuss medical history, family history, lifestyle, current concerns and the health goals that matter most to you.</p></article>
         <article class="process-step"><div class="process-number">2</div><h3>Core assessment and agreed testing</h3><p>Complete the consultations, measurements and clinically appropriate tests included within the confirmed plan.</p></article>
         <article class="process-step"><div class="process-number">3</div><h3>Personal health report and action plan</h3><p>Receive a structured explanation of findings, clear priorities and recommendations for suitable follow-up.</p></article>
         <article class="process-step"><div class="process-number">4</div><h3>Reviews, monitoring and coordinated next steps</h3><p>Use included reviews and member benefits to monitor progress and arrange further services when appropriate.</p></article>
       </div>
     </div>
     <div class="consult-illustration" role="img" aria-label="Illustration of a private health consultation">
       <div class="consult-room-label">Private health consultation</div>
       <div class="consult-person clinician"></div><div class="consult-person patient"></div>
       <div class="consult-desk"></div><div class="consult-tablet"></div>
     </div>
   </div>
 </section>

 <section class="section" id="plan-comparison">
   <div class="container">
     <div class="compare-title"><span class="eyebrow">Full comparison</span><h2>Compare our three health plans</h2><p style="color:var(--muted)">A clear view of included, discounted and additional-cost services.</p></div>
     <div class="table-wrap">
       <table class="plan-compare-table">
         <thead><tr><th>Health plan benefit</th><th>Essential</th><th>Advanced</th><th>Premium</th></tr></thead>
         <tbody>
           ${compareRows.map(r=>`<tr>${r.map((c,i)=>{
             const display = i===0 ? c : c==="Included" ? '<span class="compare-check">✓</span>' : c==="—" ? '<span class="compare-muted">—</span>' : c;
             return `<td data-label="${i===0?'Benefit':['Essential','Advanced','Premium'][i-1]}">${display}</td>`;
           }).join('')}</tr>`).join('')}
         </tbody>
       </table>
     </div>
     <div class="notice">The final membership contract must state exact test panels, appointment limits, imaging allowances, exclusions, minimum term, renewal arrangements and cancellation rights.</div>
     <div class="plan-section-cta">
       <a class="btn btn-primary" href="#book?route=join">Join a Health Plan</a>
       <a class="btn btn-outline" href="#book?service=Health Plan Advice">Speak to a Health Adviser</a>
     </div>
   </div>
 </section>

 <section class="section section-ivory">
   <div class="container">
     <div class="section-head"><div><span class="eyebrow">Questions</span><h2>Health plan FAQs</h2></div></div>
     ${[
       ["Can I pay monthly or annually?","The website can support both options. The final annual saving, minimum term and renewal rules must be confirmed before launch."],
       ["Are scans included in every plan?","No. Imaging should be shown as included, discounted or additional cost according to the final plan rules and clinical suitability."],
       ["Can I upgrade my membership?","The member portal can support upgrades, with any price difference and new benefits explained before payment."],
       ["Can I book services that are not included?","Yes. The system should show the standard price, member benefit and amount due before confirmation."],
       ["Is the membership a substitute for emergency care?","No. Membership is designed for planned private health management and must not be used for emergencies."]
     ].map(x=>`<div class="accordion"><button aria-expanded="false">${x[0]}<span>+</span></button><div class="accordion-content"><p>${x[1]}</p></div></div>`).join('')}
   </div>
 </section>`;
 activateAccordions();
}
function setBilling(period){
 const monthly = period==='monthly';
 const mBtn=qs('#monthlyBilling'), aBtn=qs('#annualBilling');
 if(mBtn) mBtn.classList.toggle('active',monthly);
 if(aBtn) aBtn.classList.toggle('active',!monthly);
 qsa('[data-plan-price]').forEach(el=>{
   const value=monthly?el.dataset.monthly:el.dataset.annual;
   el.innerHTML=`${value}<small>${monthly?'/month':'/year'}</small>`;
 });
 qsa('[data-plan-note]').forEach(el=>{
   el.textContent=monthly?el.dataset.monthlyNote:el.dataset.annualNote;
 });
}
function directoryPage(type){
 const isHealth = type==='health';
 const title = isHealth?'60 Health Checks':'Diagnostic Imaging';
 const eyebrow = isHealth?'Searchable health-check library':'Scans and investigations';
 const intro = isHealth?'Explore 12 clearly organised health categories. Each assessment has a dedicated page, price, preparation guidance and membership status.':'Search by scan type, body area, referral requirement or location. Direct-booking and referral-based services use different booking routes.';
 const data = isHealth?DATA.healthChecks:DATA.imaging;
 const groups = [...new Set(data.map(x=>isHealth?x.group:x.category))];
 app.innerHTML = `<section class="detail-hero"><div class="container"><span class="eyebrow">${eyebrow}</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">${title}</h1><p class="lead">${intro}</p></div></section>
 <section class="section"><div class="container">
   <div class="toolbar"><input class="control" id="dirSearch" placeholder="Search by service, symptom, body area or category"><select class="control" id="dirGroup"><option value="">All categories</option>${groups.map(g=>`<option>${g}</option>`).join('')}</select><select class="control" id="dirSort"><option value="az">A–Z</option><option value="price-low">Price low to high</option><option value="price-high">Price high to low</option></select></div>
   <div class="directory-layout">
     <aside class="sidebar"><strong>Browse categories</strong><button class="active" data-group="">All ${title}</button>${groups.map(g=>`<button data-group="${escapeHtml(g)}">${escapeHtml(g)}</button>`).join('')}</aside>
     <div><div id="dirCount" style="margin-bottom:14px;color:var(--muted)"></div><div class="directory-results" id="dirResults"></div></div>
   </div>
 </div></section>
 <section class="section section-ivory"><div class="container"><div class="banner"><div><h2>Not sure which ${isHealth?'health check':'scan'} is right?</h2><p>Use the guided booking route or start with a consultation. The website should guide navigation, not diagnose a condition.</p></div><a class="btn btn-gold" href="#book?route=${isHealth?'health':'imaging'}">Help Me Choose</a></div></div></section>`;
 window.dirState={type,data,group:'',search:'',sort:'az'};
 renderDirectory();
 qs('#dirSearch').addEventListener('input',e=>{dirState.search=e.target.value.toLowerCase();renderDirectory()});
 qs('#dirGroup').addEventListener('change',e=>{dirState.group=e.target.value;renderDirectory();highlightSidebar()});
 qs('#dirSort').addEventListener('change',e=>{dirState.sort=e.target.value;renderDirectory()});
 qsa('.sidebar button').forEach(b=>b.addEventListener('click',()=>{dirState.group=b.dataset.group;qs('#dirGroup').value=dirState.group;renderDirectory();highlightSidebar()}));
}
function highlightSidebar(){qsa('.sidebar button').forEach(b=>b.classList.toggle('active',b.dataset.group===dirState.group))}
function renderDirectory(){
 let arr=[...dirState.data];
 if(dirState.group) arr=arr.filter(x=>(dirState.type==='health'?x.group:x.category)===dirState.group);
 if(dirState.search) arr=arr.filter(x=>JSON.stringify(x).toLowerCase().includes(dirState.search));
 const num=x=>Number((x.price||'0').replace(/[^0-9]/g,''));
 if(dirState.sort==='az') arr.sort((a,b)=>a.name.localeCompare(b.name));
 if(dirState.sort==='price-low') arr.sort((a,b)=>num(a)-num(b));
 if(dirState.sort==='price-high') arr.sort((a,b)=>num(b)-num(a));
 qs('#dirCount').textContent=`${arr.length} service${arr.length===1?'':'s'} found`;
 qs('#dirResults').innerHTML=arr.length?arr.map(x=>serviceCard(x,dirState.type)).join(''):`<div class="empty"><h3>No matching services</h3><p>Try a broader search or clear the filters.</p></div>`;
}
function bloodPage(){
 app.innerHTML = `<section class="detail-hero"><div class="container"><span class="eyebrow">Tests and screening</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Private blood tests with clear clinical guidance</h1><p class="lead">Compare tests, fasting requirements, result times and clinical-review status before booking.</p><div class="hero-actions"><a class="btn btn-primary" href="#book?route=blood">Book a Blood Test</a><a class="btn btn-outline" href="#book?service=Blood Test Consultation">Help Me Choose</a></div></div></section>
 <section class="section"><div class="container">
 <div class="toolbar"><input class="control" id="bloodSearch" placeholder="Search blood tests"><select class="control" id="bloodSort"><option value="az">A–Z</option><option value="price-low">Price low to high</option></select></div>
 <div class="table-wrap"><table><thead><tr><th>Blood test</th><th>What it checks</th><th>Price</th><th>Fasting</th><th>Results</th><th>Action</th></tr></thead><tbody id="bloodRows"></tbody></table></div>
 </div></section>
 <section class="section section-ivory"><div class="container"><div class="grid grid-3">
 ${stepCard('01','Choose your test','Search by health goal, marker or concern.')}
 ${stepCard('02','Book collection','Choose a confirmed clinic, date and time.')}
 ${stepCard('03','Receive results','Results are delivered securely with the stated review pathway.')}
 </div></div></section>`;
 const render=()=>{
  let arr=[...DATA.bloodTests];
  const s=qs('#bloodSearch').value.toLowerCase();
  if(s) arr=arr.filter(x=>JSON.stringify(x).toLowerCase().includes(s));
  if(qs('#bloodSort').value==='az') arr.sort((a,b)=>a.name.localeCompare(b.name));
  else arr.sort((a,b)=>Number(a.price.replace(/\D/g,''))-Number(b.price.replace(/\D/g,'')));
  qs('#bloodRows').innerHTML=arr.map(x=>`<tr><td data-label="Blood test"><strong>${x.name}</strong></td><td data-label="What it checks">${x.desc}</td><td data-label="Price"><strong>${x.price}</strong></td><td data-label="Fasting">${x.fasting}</td><td data-label="Results">${x.result}</td><td data-label="Action"><a class="btn btn-outline" href="#detail/blood/${x.slug}">View</a></td></tr>`).join('');
 };
 qs('#bloodSearch').addEventListener('input',render);qs('#bloodSort').addEventListener('change',render);render();
}
function servicesPage(){
 const cards=[
  ['♂','Men’s Health','Hormones, prostate, fertility, sexual health and prevention','#mens'],
  ['♀','Women’s Health','Hormones, fertility, menstrual health, breast health and prevention','#womens'],
  ['✓','Health Checks','60 individual health-check pathways','#health-checks'],
  ['◍','Blood Tests','Individual tests and comprehensive blood panels','#blood-tests'],
  ['◉','Diagnostic Imaging','MRI, CT, ultrasound, X-ray, DEXA and cardiac investigations','#imaging'],
  ['⌁','Specialist Procedures','Colonoscopy, endoscopy and coordinated specialist pathways','#procedures'],
  ['▣','Private GP','Virtual GP consultations, results review and follow-up','#online-doctor'],
  ['♢','Health Memberships','Essential, Advanced and Premium plans','#plans'],
  ['⌖','Clinics & Locations','London clinic contact, video appointments and approved partners','#locations'],
  ['H&H','About His & Her Health','Our patient-first approach, mission and care model','#about'],
  ['✚','Medical & Lifestyle','General health, preventive care, diagnostics and lifestyle support','#lifestyle'],
  ['◌','Dental Aesthetics','Whitening, composite enhancements, maintenance and smile care','#dental'],
  ['◇','Aesthetics','Personalised aesthetics information, consultations and treatment pathways','#aesthetics'],
 ];
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">All services</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">One searchable gateway to the whole platform</h1><p class="lead">Find a consultation, health check, blood test, scan, procedure, membership or location without navigating dozens of disconnected pages.</p><div class="hero-search"><input id="serviceSearch" placeholder="Search all services"><button class="btn btn-gold" onclick="serviceSearch()">Search</button></div></div></section>
 <section class="section"><div class="container"><div class="grid grid-3">${cards.map(c=>pathCard(...c)).join('')}</div></div></section>
 <section class="section section-soft"><div class="container"><div class="section-head"><div><h2>Browse popular services</h2></div></div><div class="directory-results">${DATA.healthChecks.slice(0,3).map(x=>serviceCard(x,'health')).join('')}${DATA.imaging.slice(0,2).map(x=>serviceCard(x,'imaging')).join('')}${DATA.bloodTests.slice(0,1).map(x=>serviceCard(x,'blood')).join('')}</div></div></section>`;
}

function onlineDoctor(){
 const consults=[
   {id:'standard',name:'Private GP Virtual Consultation',best:'New medical concern or general GP advice',duration:'15–20 mins',price:'Contact for price'},
   {id:'extended',name:'Extended GP Consultation',best:'Multiple or more complex concerns',duration:'30 mins',price:'Contact for price'},
   {id:'followup',name:'GP Follow-Up',best:'Follow-up after a previous consultation',duration:'15 mins',price:'Contact for price'}
 ];
 const helpTopics=['General Health','Women’s Health','Men’s Health','Prescriptions','Blood Test Review','Results Discussion','Referrals','Second Opinion','Skin Concerns','Sexual Health','Mental Wellbeing','Ongoing Conditions'];
 const state={consult:null,date:null,time:null,payment:null,month:7,year:2026};
 const sampleAvailability={
   morning:['09:00','09:30','10:00','10:30','11:00'],
   afternoon:['13:00','13:30','14:00','15:00','16:30'],
   evening:['17:00','17:30','18:00','18:30']
 };
 app.innerHTML=`<div class="virtual-gp-page">
 <section class="virtual-gp-hero">
   <div class="container virtual-gp-hero-grid">
     <div>
       <span class="eyebrow">Private GP · Video consultation</span>
       <h1>Private GP Virtual Consultation</h1>
       <p class="lead">Speak privately with an experienced GP from home, work or while travelling.</p>
       <div class="virtual-gp-flowline"><span>Book online</span><span>Choose your appointment</span><span>Pay securely</span><span>Receive your consultation link</span></div>
       <div class="hero-actions" style="margin-top:24px"><a class="btn btn-primary" href="#vgp-consultations">Book a Virtual GP</a><a class="btn btn-outline" href="#vgp-calendar">View Available Times</a></div>
       <div class="vgp-emergency"><strong>Not an emergency service.</strong> For a life-threatening emergency, call 999. If you are unsure whether you need emergency help, NHS 111 can advise.</div>
     </div>
     <div class="virtual-gp-visual">
       <span class="demo-badge">Secure virtual care</span>
       <h3 style="color:#fff;font-size:1.6rem;margin:14px 0 16px">Private care, wherever you are</h3>
       <div class="screen">
         <div class="screen-head"><div class="screen-person"><div class="virtual-gp-avatar">GP</div><div><strong>Private GP Consultation</strong><div style="color:var(--muted);font-size:.8rem">Secure video appointment</div></div></div><span class="pill green">Ready</span></div>
         <div class="virtual-gp-video">Your consultation<small>Video link sent after confirmed booking</small></div>
       </div>
       <div class="virtual-gp-trust"><div>Private</div><div>Secure checkout</div><div>Clear next steps</div></div>
     </div>
   </div>
 </section>

 <section class="vgp-section" id="vgp-consultations">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">1. Choose consultation</span><h2>Select the appointment that fits your needs</h2></div><p>Choose a consultation first, then select your date and time on the same page.</p></div>
     <div class="vgp-progress"><div class="pstep active" data-progress="consult">1 · Consultation</div><div class="pstep" data-progress="calendar">2 · Date & Time</div><div class="pstep" data-progress="details">3 · Your Details</div><div class="pstep" data-progress="payment">4 · Payment</div><div class="pstep" data-progress="confirmed">5 · Confirmed</div></div>
     <div class="consultation-grid">
       ${consults.map(c=>`<article class="consultation-card" data-consult="${c.id}"><h3>${c.name}</h3><p>${c.best}</p><div class="consult-meta"><span>${c.duration}</span><span>${c.price}</span></div><button class="btn btn-primary" type="button" data-select-consult="${c.id}">Select & Book</button></article>`).join('')}
     </div>
   </div>
 </section>

 <section class="vgp-section vgp-section-soft">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">How can we help?</span><h2>Start with the reason for your appointment</h2></div><p>These tiles help patients orient themselves without having to diagnose their own condition.</p></div>
     <div class="help-grid">${helpTopics.map(t=>`<button class="help-tile" type="button" data-help="${t}"><strong>${t}</strong><small>Explore within a GP consultation</small></button>`).join('')}</div>
     <div class="notice" style="margin-top:18px"><strong>Not sure which appointment you need?</strong> Book a Private GP Consultation and the doctor can discuss the appropriate next steps with you.</div>
   </div>
 </section>

 <section class="vgp-section" id="vgp-calendar">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">2. Choose date & time</span><h2>Choose Your Appointment</h2></div><p>Illustrative availability for this website preview. Connect this calendar to the live clinic diary before launch.</p></div>
     <div class="vgp-booking-shell">
       <div class="vgp-panel" id="calendarPanel">
         <div class="calendar-head"><strong id="calendarTitle">August 2026</strong><div class="calendar-nav"><button type="button" id="prevMonth" aria-label="Previous month">‹</button><button type="button" id="nextMonth" aria-label="Next month">›</button></div></div>
         <div class="calendar-grid" id="calendarGrid"></div>
         <div class="availability-note">Displayed availability is illustrative until the live clinical calendar is connected.</div>
         <div class="time-groups vgp-hidden" id="timeGroups">
           <div class="time-group"><h4>Morning</h4><div class="time-grid" data-time-group="morning"></div></div>
           <div class="time-group"><h4>Afternoon</h4><div class="time-grid" data-time-group="afternoon"></div></div>
           <div class="time-group"><h4>Evening</h4><div class="time-grid" data-time-group="evening"></div></div>
         </div>
       </div>
       <aside class="vgp-panel booking-summary">
         <span class="eyebrow">Your booking</span><h3 style="margin-top:10px">Appointment summary</h3>
         <div class="summary-row"><span>Consultation</span><strong id="sumConsult">Choose a consultation</strong></div>
         <div class="summary-row"><span>Date</span><strong id="sumDate">—</strong></div>
         <div class="summary-row"><span>Time</span><strong id="sumTime">—</strong></div>
         <div class="summary-row"><span>Duration</span><strong id="sumDuration">—</strong></div>
         <div class="summary-row"><span>Fee</span><strong id="sumPrice">—</strong></div>
       </aside>
     </div>
   </div>
 </section>

 <section class="vgp-section vgp-section-soft" id="vgp-details">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">3. Your details</span><h2>Patient information</h2></div><p>This section becomes available after a consultation, date and time have been selected.</p></div>
     <div class="vgp-panel locked" id="detailsPanel">
       <div class="vgp-form-grid">
         <label>First name<input id="vgpFirst" autocomplete="given-name" required></label>
         <label>Surname<input id="vgpSurname" autocomplete="family-name" required></label>
         <label>Date of birth<input id="vgpDob" type="date" required></label>
         <label>Mobile number<input id="vgpMobile" type="tel" autocomplete="tel" required></label>
         <label>Email address<input id="vgpEmail" type="email" autocomplete="email" required></label>
         <label>Postcode<input id="vgpPostcode" autocomplete="postal-code" required></label>
         <label class="full">What would you like to discuss?<textarea id="vgpReason" placeholder="Please briefly describe the reason for your consultation." required></textarea></label>
         <div class="full vgp-upload"><strong>Upload a document or photograph</strong><p style="color:var(--muted);margin:4px 0 10px">Optional — useful for previous results, letters or an image you would like the GP to review. Document upload is disabled until secure clinical storage is connected.</p><input id="vgpFile" type="file" accept=".pdf,.jpg,.jpeg,.png,.heic"></div>
       </div>
       <div class="vgp-consent">
         <label><input id="consentPrivacy" type="checkbox"> <span>I have read the clinic privacy information and understand how my information will be used for this booking.</span></label>
         <label><input id="consentVirtual" type="checkbox"> <span>I understand that a virtual consultation may not be suitable for every concern and that an in-person assessment may be recommended where appropriate.</span></label>
       </div>
       <div class="card-actions" style="margin-top:16px"><button class="btn btn-primary" id="continuePayment" type="button">Continue to Secure Payment</button></div>
     </div>
   </div>
 </section>

 <section class="vgp-section" id="vgp-payment">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">4. Secure payment</span><h2>Pay & confirm your appointment</h2></div><p>Online payment confirmation is activated only after the approved payment gateway and live calendar are connected.</p></div>
     <div class="vgp-booking-shell">
       <div class="vgp-panel locked" id="paymentPanel">
         <span class="demo-badge">Payment gateway connection required before online payment is activated</span>
         <h3 style="margin-top:14px">Flexible Ways to Pay</h3>
         <div class="payment-choice-grid">
           <button class="payment-choice" type="button" data-pay="Card">Debit / Credit Card</button>
           <button class="payment-choice" type="button" data-pay="Apple Pay">Apple Pay</button>
           <button class="payment-choice" type="button" data-pay="Google Pay">Google Pay</button>
           <button class="payment-choice" type="button" data-pay="Klarna">Klarna<small>Where available</small></button>
         </div>
         <div class="payment-choice disabled" style="margin-bottom:12px">Bank Transfer <small>Not enabled for instant booking in this prototype</small></div>
         <div class="payment-disclaimer"><strong>Klarna:</strong> Klarna payment options may be available at checkout. Eligibility and available payment options are confirmed by Klarna.</div>
         <button class="btn btn-primary pay-confirm" type="button" id="payConfirm">Pay & Confirm Appointment</button>
       </div>
       <aside class="vgp-panel booking-summary">
         <span class="eyebrow">Payment summary</span><h3 style="margin-top:10px">Your booking</h3>
         <div class="summary-row"><span>Appointment</span><strong id="payConsult">Private GP Virtual Consultation</strong></div>
         <div class="summary-row"><span>Date</span><strong id="payDate">—</strong></div>
         <div class="summary-row"><span>Time</span><strong id="payTime">—</strong></div>
         <div class="summary-row"><span>Duration</span><strong id="payDuration">—</strong></div>
         <div class="summary-row"><span>Consultation fee</span><strong id="payPrice">Contact for price</strong></div>
       </aside>
     </div>
   </div>
 </section>

 <section class="vgp-section vgp-section-soft">
   <div class="container">
     <div class="confirmation-box" id="confirmationBox">
       <div class="confirm-check">✓</div><span class="eyebrow">5. Confirmed</span><h2 style="margin-top:12px">You’re Booked</h2>
       <h3 id="confirmConsult">Private GP Virtual Consultation</h3>
       <p><strong id="confirmDate">—</strong><br><strong id="confirmTime">—</strong> · <span id="confirmDuration">—</span></p>
       <div class="notice" style="max-width:700px;margin:18px auto;text-align:left"><strong>Your video consultation</strong><br>A secure consultation link will be sent to <strong id="confirmEmail">your email address</strong>. In production, the booking confirmation can also include clinician details, payment reference, add-to-calendar and reschedule/cancellation links.</div>
       <div class="confirm-actions"><button class="btn btn-primary" type="button" id="addCalendar">Add to Calendar</button><button class="btn btn-outline" type="button" id="viewBooking">View My Booking</button><button class="btn btn-outline" type="button" id="rescheduleBooking">Reschedule</button><button class="btn btn-outline" type="button" id="cancelBooking">Cancel Appointment</button></div>
     </div>
   </div>
 </section>

 <section class="vgp-section">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">Private healthcare, made simple</span><h2>One connected booking journey</h2></div></div>
     <div class="simple-steps">
       ${[
         ['1','Choose your consultation','Select the appointment that suits your needs.'],
         ['2','Choose your time','See available appointments directly on the page.'],
         ['3','Pay securely','Use one of the available online payment methods.'],
         ['4','Meet your GP','Receive your secure video consultation link after confirmation.'],
         ['5','Next steps','Prescriptions, investigations, referrals or follow-up can be discussed where clinically appropriate.']
       ].map(s=>`<article class="simple-step"><div class="num">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></article>`).join('')}
     </div>
   </div>
 </section>

 <section class="vgp-section vgp-section-soft">
   <div class="container">
     <div class="vgp-heading"><div><span class="eyebrow">Important information</span><h2>Before you book</h2></div><p>Keep detailed information collapsed so the booking page stays calm and easy to use.</p></div>
     <div class="info-accordions">
       ${[
         ['Virtual consultation suitability','Virtual consultations can be convenient for many concerns, but they are not suitable for every situation. The clinician may recommend an in-person assessment where needed.'],
         ['Prescriptions','A prescription may be considered only where clinically appropriate following assessment.'],
         ['Referrals','Where appropriate, the GP may discuss referral options and the next steps for specialist care.'],
         ['Tests and investigations','Blood tests, imaging or other investigations may be discussed where clinically appropriate and may require separate booking or fees.'],
         ['Medical certificates / letters','Availability, eligibility and fees for certificates or letters should be confirmed by the clinic before publication.'],
         ['Cancellation & rescheduling','Publish your confirmed cancellation window, rescheduling rules and any applicable charges before launch.'],
         ['Privacy & confidentiality','Health information should be handled through the clinic’s secure systems and according to the published privacy information.'],
         ['Emergency / urgent medical care notice','This service is not for life-threatening emergencies. Call 999 for a life-threatening emergency. If you are unsure what level of urgent help you need, use NHS 111.'],
         ['Terms & conditions','Add the clinic’s confirmed booking, payment, refund, cancellation and service terms before launch.']
       ].map(x=>`<div class="accordion"><button type="button">${x[0]}<span>+</span></button><div class="accordion-content"><p>${x[1]}</p></div></div>`).join('')}
     </div>
   </div>
 </section>
 </div>`;

 const $=s=>document.querySelector(s);
 const $$=s=>Array.from(document.querySelectorAll(s));
 const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const weekdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

 function updateProgress(step){
   const order=['consult','calendar','details','payment','confirmed'];
   const idx=order.indexOf(step);
   $$('.pstep').forEach((el,i)=>el.classList.toggle('active',i<=idx));
 }
 function selectedConsult(){
   return consults.find(c=>c.id===state.consult);
 }
 function updateSummary(){
   const c=selectedConsult();
   $('#sumConsult').textContent=c?c.name:'Choose a consultation';
   $('#sumDuration').textContent=c?c.duration:'—';
   $('#sumPrice').textContent=c?c.price:'—';
   $('#sumDate').textContent=state.date?formatDate(state.date):'—';
   $('#sumTime').textContent=state.time||'—';
   $('#payConsult').textContent=c?c.name:'Private GP Virtual Consultation';
   $('#payDuration').textContent=c?c.duration:'—';
   $('#payPrice').textContent=c?c.price:'Contact for price';
   $('#payDate').textContent=state.date?formatDate(state.date):'—';
   $('#payTime').textContent=state.time||'—';
 }
 function formatDate(iso){
   const d=new Date(iso+'T12:00:00');
   return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 }
 function selectConsult(id){
   state.consult=id; state.date=null; state.time=null;
   $$('.consultation-card').forEach(c=>c.classList.toggle('selected',c.dataset.consult===id));
   updateSummary(); renderCalendar(); updateProgress('calendar');
   document.getElementById('vgp-calendar').scrollIntoView({behavior:'smooth',block:'start'});
 }
 $$('[data-select-consult]').forEach(b=>b.addEventListener('click',()=>selectConsult(b.dataset.selectConsult)));
 $$('[data-help]').forEach(b=>b.addEventListener('click',()=>{
   if(!state.consult) selectConsult('standard');
   setTimeout(()=>{const reason=$('#vgpReason'); if(reason && !reason.value) reason.value=b.dataset.help+' — ';},350);
 }));

 function renderCalendar(){
   const grid=$('#calendarGrid'); if(!grid)return;
   $('#calendarTitle').textContent=`${monthNames[state.month]} ${state.year}`;
   grid.innerHTML=weekdays.map(d=>`<div class="dow">${d}</div>`).join('');
   const first=new Date(state.year,state.month,1);
   const firstMon=(first.getDay()+6)%7;
   const days=new Date(state.year,state.month+1,0).getDate();
   for(let i=0;i<firstMon;i++) grid.insertAdjacentHTML('beforeend','<button class="calendar-day blank" disabled></button>');
   for(let day=1;day<=days;day++){
     const d=new Date(state.year,state.month,day);
     const dow=d.getDay();
     const iso=`${state.year}-${String(state.month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
     const unavailable=(dow===0)||(day%11===0);
     const selected=state.date===iso;
     grid.insertAdjacentHTML('beforeend',`<button type="button" class="calendar-day ${selected?'selected':''}" data-date="${iso}" ${unavailable?'disabled':''}>${day}</button>`);
   }
   grid.querySelectorAll('[data-date]').forEach(btn=>btn.addEventListener('click',()=>selectDate(btn.dataset.date)));
 }
 function selectDate(iso){
   if(!state.consult){selectConsult('standard');return}
   state.date=iso; state.time=null; renderCalendar(); renderTimes(); updateSummary(); updateProgress('calendar');
   $('#timeGroups').classList.remove('vgp-hidden');
 }
 function renderTimes(){
   Object.entries(sampleAvailability).forEach(([group,times])=>{
     const wrap=document.querySelector(`[data-time-group="${group}"]`);
     wrap.innerHTML=times.map((t,i)=>`<button type="button" class="time-btn ${state.time===t?'selected':''}" data-time="${t}" ${(i===1 && state.date && Number(state.date.slice(-2))%2===0)?'disabled':''}>${t}</button>`).join('');
     wrap.querySelectorAll('[data-time]').forEach(btn=>btn.addEventListener('click',()=>selectTime(btn.dataset.time)));
   });
 }
 function selectTime(t){
   state.time=t; renderTimes(); updateSummary();
   $('#detailsPanel').classList.remove('locked'); updateProgress('details');
   document.getElementById('vgp-details').scrollIntoView({behavior:'smooth',block:'start'});
 }
 $('#prevMonth').addEventListener('click',()=>{state.month--;if(state.month<0){state.month=11;state.year--}state.date=null;state.time=null;$('#timeGroups').classList.add('vgp-hidden');renderCalendar();updateSummary()});
 $('#nextMonth').addEventListener('click',()=>{state.month++;if(state.month>11){state.month=0;state.year++}state.date=null;state.time=null;$('#timeGroups').classList.add('vgp-hidden');renderCalendar();updateSummary()});

 $('#continuePayment').addEventListener('click',()=>{
   const required=['#vgpFirst','#vgpSurname','#vgpDob','#vgpMobile','#vgpEmail','#vgpPostcode','#vgpReason'];
   const missing=required.find(s=>!$(s).value.trim());
   if(!state.consult||!state.date||!state.time){alert('Please choose your consultation, date and time first.');return}
   if(missing){$(missing).focus();alert('Please complete the required patient details.');return}
   if(!$('#consentPrivacy').checked||!$('#consentVirtual').checked){alert('Please confirm the privacy and virtual consultation statements before continuing.');return}
   $('#paymentPanel').classList.remove('locked'); updateProgress('payment'); updateSummary();
   document.getElementById('vgp-payment').scrollIntoView({behavior:'smooth',block:'start'});
 });
 $$('[data-pay]').forEach(b=>b.addEventListener('click',()=>{
   state.payment=b.dataset.pay;
   $$('[data-pay]').forEach(x=>x.classList.toggle('selected',x===b));
 }));
 $('#payConfirm').addEventListener('click',()=>{
   if(!state.payment){alert('Please choose a payment method.');return}
   const c=selectedConsult();
   $('#confirmConsult').textContent=c.name;
   $('#confirmDate').textContent=formatDate(state.date);
   $('#confirmTime').textContent=state.time;
   $('#confirmDuration').textContent=c.duration;
   $('#confirmEmail').textContent=$('#vgpEmail').value;
   $('#confirmationBox').classList.add('show');
   updateProgress('confirmed');
   $('#confirmationBox').scrollIntoView({behavior:'smooth',block:'center'});
 });
 $('#viewBooking').addEventListener('click',()=>document.getElementById('vgp-calendar').scrollIntoView({behavior:'smooth'}));
 $('#rescheduleBooking').addEventListener('click',()=>{
   state.date=null;state.time=null;renderCalendar();updateSummary();$('#timeGroups').classList.add('vgp-hidden');document.getElementById('vgp-calendar').scrollIntoView({behavior:'smooth'});
 });
 $('#cancelBooking').addEventListener('click',()=>{
   $('#confirmationBox').innerHTML='<div class="confirm-check">✓</div><h2>Appointment cancellation requested</h2><p>Online cancellation automation is not yet activated. Please contact the clinic to cancel or reschedule.</p>';
 });
 $('#addCalendar').addEventListener('click',()=>{
   if(!state.date||!state.time)return;
   const c=selectedConsult();
   const start=new Date(`${state.date}T${state.time}:00`);
   const mins=parseInt(c.duration)||20;
   const end=new Date(start.getTime()+mins*60000);
   const stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
   const ics=`BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:${stamp(start)}
DTEND:${stamp(end)}
SUMMARY:${c.name}
DESCRIPTION:His & Her Health virtual GP consultation. Secure joining details are sent after confirmed booking.
END:VEVENT
END:VCALENDAR`;
   const blob=new Blob([ics],{type:'text/calendar'});
   const url=URL.createObjectURL(blob);
   const a=document.createElement('a');a.href=url;a.download='his-her-health-virtual-gp.ics';a.click();URL.revokeObjectURL(url);
 });

 renderCalendar(); updateSummary(); activateAccordions();
}

function locationsPage(){
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">Clinics and diagnostic partners</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Find the right location for your service</h1><p class="lead">Start with the verified His & Her Health London contact location, video appointments and confirmed diagnostic partners. Partner-site details are only published after confirmation.</p><div class="hero-search"><input placeholder="Enter town, city or postcode"><button class="btn btn-gold">Search Locations</button></div></div></section>
 <section class="section"><div class="container"><div class="toolbar"><select class="control"><option>All services</option><option>Blood tests</option><option>Health checks</option><option>MRI</option><option>Ultrasound</option><option>Online doctor</option></select><select class="control"><option>Any distance</option><option>Within 5 miles</option><option>Within 10 miles</option><option>Within 25 miles</option></select><button class="btn btn-outline">Use My Location</button></div>
 <div class="map-shell" aria-label="Illustrative map placeholder"><div class="map-road" style="width:130%;height:28px;left:-10%;top:45%;transform:rotate(15deg)"></div><div class="map-road" style="width:110%;height:22px;left:-5%;top:55%;transform:rotate(-22deg)"></div><div class="map-road" style="width:26px;height:120%;left:46%;top:-10%;transform:rotate(8deg)"></div><div class="map-pin" style="left:33%;top:38%"></div><div class="map-pin" style="left:58%;top:47%;background:var(--teal)"></div><div class="map-pin" style="left:72%;top:30%;background:var(--rose)"></div></div>
 </div></section>
 <section class="section section-soft"><div class="container"><div class="section-head"><div><h2>Location cards</h2></div><p>Direct clinics and partner sites must be clearly labelled.</p></div><div class="grid grid-3">
 ${[
 ['His & Her Health — London','Suite 95, 95 Wilton Road, London SW1V 1BZ','Consultations, health checks and patient support · +44 (774) 895 3000'],
 ['Diagnostic Partners — London','Published after provider confirmation','MRI, CT, ultrasound, X-ray and specialist diagnostics where arranged'],
 ['Video Appointments','Remote service','Online GP, results review and membership follow-up']
 ].map((x,i)=>`<article class="card location-card"><div class="fake-image"></div><span class="pill ${i===0?'green':'gold'}">${x[1]}</span><h3 style="margin-top:12px">${x[0]}</h3><p>${x[2]}</p><div class="service-meta"><span class="pill">Contact line: Monday–Sunday 24/7</span><span class="pill">Ask us about accessibility before attending</span></div><div class="card-actions"><a class="btn btn-outline" href="#detail/location/location-${i+1}">View Location</a><a class="btn btn-primary" href="#book?location=${encodeURIComponent(x[0])}">Book Here</a></div></article>`).join('')}
 </div></div></section>`;
}
function proceduresPage(){
 const items=[
  ['Colonoscopy','Digestive procedure','Consultation or referral required','Contact for price'],
  ['Gastroscopy','Digestive procedure','Consultation or referral required','Contact for price'],
  ['Endoscopy Pathway','Digestive investigation','Clinical review required','Contact for price'],
  ['Minor Surgery','Specialist procedure','Assessment required','Contact for price'],
  ['Joint Injection','Musculoskeletal procedure','Assessment required','Contact for price'],
  ['Sleep Study','Sleep investigation','Clinical review required','Contact for price'],
  ['Physiotherapy Assessment','Musculoskeletal care','Direct booking','Contact for price'],
  ['Dermatology Procedure','Skin pathway','Consultation required','Contact for price']
 ];
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">Specialist procedures</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Procedures connected to consultation, preparation and follow-up</h1><p class="lead">Specialist services use an eligibility or referral pathway before payment when clinically necessary.</p></div></section>
 <section class="section"><div class="container"><div class="directory-results">${items.map((x,i)=>`<article class="card service-card"><div class="card-icon">⌁</div><h3>${x[0]}</h3><p>${x[1]} delivered directly or through an approved partner, subject to confirmed availability.</p><div class="service-meta"><span class="pill gold">${x[2]}</span></div><div style="margin-top:auto"><strong>${x[3]}</strong><div class="card-actions"><a class="btn btn-outline" href="#detail/procedure/${i}">View Details</a><a class="btn btn-primary" href="#book?service=${encodeURIComponent(x[0])}">Request Appointment</a></div></div></article>`).join('')}</div></div></section>`;
}
function detailPage(type,slug){
 let item, label, desc, prep, action;
 if(type==='health'){item=DATA.healthChecks.find(x=>x.slug===slug);label=item?.group;desc=`This ${item?.name.toLowerCase()} is designed to provide a structured review of relevant risks, symptoms and health indicators, followed by clear next steps.`;prep='Preparation depends on the confirmed tests included. Fasting and medication instructions will be shown before booking.';action='Book Health Check';}
 if(type==='imaging'){item=DATA.imaging.find(x=>x.slug===slug);label=item?.category;desc=`A private ${item?.name} pathway for the ${item?.area.toLowerCase()} area. Booking is subject to clinical suitability and referral requirements.`;prep='Preparation, contrast requirements and safety screening will be confirmed before the appointment.';action=item?.referral?.toLowerCase().includes('direct')?'Book Scan':'Request Scan';}
 if(type==='blood'){item=DATA.bloodTests.find(x=>x.slug===slug);label='Blood Test';desc=`This test measures ${item?.desc.toLowerCase()} and should be interpreted alongside relevant symptoms, history and other clinical information.`;prep=`Fasting requirement: ${item?.fasting}. Final preparation instructions will be confirmed at booking.`;action='Book Blood Test';}
 if(type==='location'){item={name:'Clinic or Partner Location',price:'',duration:'',result:'',member:''};label='Location';desc='This page template will hold the genuine address, services, clinicians, opening hours, accessibility and directions once confirmed.';prep='Bring photographic identification, medication information and any relevant referral or previous reports.';action='Book at This Location';}
 if(type==='procedure'){item={name:['Colonoscopy','Gastroscopy','Endoscopy Pathway','Minor Surgery','Joint Injection','Sleep Study','Physiotherapy Assessment','Dermatology Procedure'][Number(slug)]||'Specialist Procedure',price:'Contact for price'};label='Specialist Procedure';desc='This procedure page connects consultation, suitability, preparation, partner location, deposit or payment and follow-up information.';prep='Preparation and recovery guidance must be clinically approved for the exact procedure and provider.';action='Request Appointment';}
 if(!item){app.innerHTML='<section class="section"><div class="container"><div class="empty"><h2>Service not found</h2><a class="btn btn-primary" href="#services">Return to services</a></div></div></section>';return}
 const price=item.price||'Contact for price';
 app.innerHTML=`<section class="detail-hero"><div class="container"><div class="breadcrumb"><a href="#home">Home</a><span>›</span><a href="#services">Services</a><span>›</span><span>${item.name}</span></div><span class="eyebrow">${label}</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">${item.name}</h1><p class="lead">${desc}</p></div></section>
 <section class="section"><div class="container detail-grid"><div>
 <h2>About this service</h2><p>${desc}</p>
 <h3>Who it may be suitable for</h3><p>Adults seeking a structured private assessment or investigation related to this service. Suitability must be confirmed against the final clinical protocol.</p>
 <h3>What may be included</h3><ul class="feature-list"><li>Pre-appointment information and suitability review</li><li>Relevant consultation, assessment, test or scan</li><li>Secure result or report pathway</li><li>Follow-up recommendations where included</li><li>Related service and membership guidance</li></ul>
 <h3>Preparation</h3><p>${prep}</p>
 <h3>Results and follow-up</h3><p>Expected result times, reporting method and clinical review status will be displayed clearly before payment.</p>
 <h3>Frequently asked questions</h3>
 ${['Do I need a referral?','What is included in the price?','How should I prepare?','How will I receive my results?'].map((q,i)=>`<div class="accordion"><button aria-expanded="false">${q}<span>+</span></button><div class="accordion-content"><p>${i===0?'Referral requirements depend on the service and are shown before booking.':i===1?'The checkout summary will show the service fee, consultation, collection or partner charges and any balance.':i===2?prep:'Results are delivered through the confirmed secure pathway, with clinical review where included.'}</p></div></div>`).join('')}
 </div>
 <aside class="price-card"><span class="pill gold">${label}</span><h3 style="margin-top:12px">Book or request this service</h3><div class="price">${price}</div><p style="color:var(--muted)">Final price and inclusions to be confirmed.</p><div class="service-meta"><span class="pill">Duration: ${item.duration||'[TO CONFIRM]'}</span><span class="pill">Results: ${item.result||'[TO CONFIRM]'}</span></div><div class="notice">Membership status: ${item.member||'Checked automatically at booking'}</div><a class="btn btn-primary" style="width:100%" href="#book?service=${encodeURIComponent(item.name)}">${action}</a><a class="btn btn-outline" style="width:100%;margin-top:10px" href="#plans">Check Membership Benefits</a>${paymentBadges()}</aside>
 </div></section>`;
 activateAccordions();
}
let booking = {step:1,route:'oneoff',service:'',practitioner:'First available qualified clinician',date:'',time:'',plan:'',location:'',price:'Contact for price',paymentMethod:'Card'};
function bookPage(){
 const p=queryParams(); booking.route=p.get('route')||booking.route; booking.service=p.get('service')||booking.service; booking.plan=p.get('plan')||booking.plan; booking.location=p.get('location')||booking.location;
 app.innerHTML=`<section class="detail-hero"><div class="container booking-shell">
 <div class="booking-info"><span class="eyebrow">Book, use a membership or join a plan</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">One connected booking journey</h1><p class="lead">Choose the route that applies to you. The live production website will connect this interface to practitioner diaries, locations, membership benefits, secure payment and confirmations.</p>
 <div class="notice danger"><strong>Emergency notice:</strong> This routine booking service is not suitable for emergencies.</div>
 <ul class="feature-list"><li>One-off consultation, check, test, scan or procedure</li><li>Existing-member benefit validation</li><li>New-member onboarding and recurring payment</li><li>Transparent price and balance summary</li></ul></div>
 <div class="booking-card" id="bookingCard"></div>
 </div></section>`;
 renderBooking();
}
function renderBooking(){
 const c=qs('#bookingCard'); if(!c)return;
 const progress=`<div class="progress">${[1,2,3,4,5].map(n=>`<span class="${n<=booking.step?'active':''}"></span>`).join('')}</div>`;
 let body='';
 if(booking.step===1){
  body=`<span class="eyebrow">Step 1 of 5</span><h3>How would you like to book?</h3>${progress}
  <div class="option-grid">
   ${[
    ['oneoff','Book a One-Off Appointment','Consultation, health check, blood test, imaging or procedure'],
    ['member','Use My Membership','Sign in and use an included or discounted benefit'],
    ['join','Join a Health Plan','Compare Essential, Advanced and Premium']
   ].map(x=>`<button class="option ${booking.route===x[0]?'selected':''}" onclick="booking.route='${x[0]}';renderBooking()"><strong>${x[1]}</strong><small>${x[2]}</small></button>`).join('')}
  </div>`;
  if(booking.route==='oneoff') body+=`<div class="form-group" style="margin-top:16px"><label>What would you like to book?</label><select id="bookService"><option value="">Select a service type</option>${['Online GP Consultation','Men’s Health Consultation','Women’s Health Consultation','Health Check','Blood Test','Diagnostic Imaging','Specialist Procedure'].map(x=>`<option ${booking.service===x?'selected':''}>${x}</option>`).join('')}</select></div>`;
  if(booking.route==='member') body+=`<div class="notice">Production flow: secure member sign-in → plan status → available benefits → amount due.</div><div class="form-grid"><div class="form-group full"><label>Member email</label><input placeholder="member@example.com"></div><div class="form-group full"><label>Password</label><input type="password" placeholder="••••••••"></div></div>`;
  if(booking.route==='join') body+=`<div class="option-grid" style="margin-top:16px">${DATA.plans.map(p=>`<button class="option ${booking.plan===p.name?'selected':''}" onclick="booking.plan='${p.name}';booking.price='${p.monthly}/month';renderBooking()"><strong>${p.name}</strong><small>${p.monthly}/month or ${p.annual}/year</small></button>`).join('')}</div>`;
  body+=`<button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="nextBooking()">Continue</button>`;
 }
 if(booking.step===2){
  body=`<span class="eyebrow">Step 2 of 5</span><h3>${booking.route==='join'?'Membership onboarding':'Choose service and appointment'}</h3>${progress}
  <div class="form-grid">
   <div class="form-group full"><label>Selected route</label><input value="${booking.route==='oneoff'?'One-Off Appointment':booking.route==='member'?'Use My Membership':'Join a Health Plan'}" disabled></div>
   <div class="form-group full"><label>${booking.route==='join'?'Selected plan':'Selected service'}</label><input id="serviceInput" value="${escapeHtml(booking.route==='join'?(booking.plan||'Select plan'):(booking.service||'Health Check'))}"></div>
   ${booking.route!=='join'?`<div class="form-group"><label>Location</label><select id="locationSelect"><option>First suitable location</option><option>Online appointment</option><option>His & Her Health — Suite 95, 95 Wilton Road, London SW1V 1BZ</option><option>Diagnostic partner — confirmed during booking</option></select></div><div class="form-group"><label>Practitioner</label><select><option>First available qualified clinician</option><option>Confirmed clinician profiles [CMS]</option></select></div>`:''}
  </div>
  ${booking.route!=='join'?`<label style="display:block;margin-top:16px">Choose a date</label><div class="tabs">${['Today','Tomorrow','Next Monday','Choose date'].map(x=>`<button class="tab ${booking.date===x?'active':''}" onclick="booking.date='${x}';renderBooking()">${x}</button>`).join('')}</div><label>Choose a time</label><div class="time-grid">${['09:00','10:30','12:00','14:30','16:00','17:30'].map(x=>`<button class="time-btn ${booking.time===x?'selected':''}" onclick="booking.time='${x}';renderBooking()">${x}</button>`).join('')}</div>`:`<div class="form-grid"><div class="form-group"><label>Payment frequency</label><select><option>Monthly</option><option>Annual</option></select></div><div class="form-group"><label>Initial assessment</label><select><option>First available</option><option>Choose date later</option></select></div></div>`}
  <div style="display:flex;gap:10px;margin-top:18px"><button class="btn btn-outline" onclick="prevBooking()">Back</button><button class="btn btn-primary" style="flex:1" onclick="nextBooking()">Continue</button></div>`;
 }
 if(booking.step===3){
  body=`<span class="eyebrow">Step 3 of 5</span><h3>Patient details and suitability</h3>${progress}
  <div class="form-grid">
   <div class="form-group"><label>First name</label><input required></div><div class="form-group"><label>Last name</label><input required></div>
   <div class="form-group"><label>Date of birth</label><input type="date" required></div><div class="form-group"><label>Mobile number</label><input type="tel" required></div>
   <div class="form-group full"><label>Email</label><input type="email" required></div>
   <div class="form-group full"><label>Main reason for booking</label><textarea placeholder="Briefly describe what you would like help with"></textarea></div>
   <div class="form-group"><label>Current medication</label><input placeholder="None or list medications"></div><div class="form-group"><label>Known allergies</label><input placeholder="None or list allergies"></div>
   <div class="form-group full"><label><input type="checkbox" style="width:auto;margin-right:8px"> I confirm I am not using this routine service for a medical emergency.</label></div>
  </div><div style="display:flex;gap:10px;margin-top:18px"><button class="btn btn-outline" onclick="prevBooking()">Back</button><button class="btn btn-primary" style="flex:1" onclick="nextBooking()">Review Booking</button></div>`;
 }
 if(booking.step===4){
  const service=booking.route==='join'?(booking.plan||'Health Membership'):(booking.service||'Selected Service');
  body=`<span class="eyebrow">Step 4 of 5</span><h3>Review and payment</h3>${progress}
  <div class="summary-box">
   <div class="summary-row"><span>Service</span><strong>${escapeHtml(service)}</strong></div>
   <div class="summary-row"><span>Practitioner / provider</span><strong>${booking.route==='join'?'Membership onboarding team':booking.practitioner}</strong></div>
   <div class="summary-row"><span>Date</span><strong>${booking.date||'[TO SELECT]'}</strong></div>
   <div class="summary-row"><span>Time</span><strong>${booking.time||'[TO SELECT]'} UK time</strong></div>
   <div class="summary-row"><span>Standard price</span><strong>${booking.price}</strong></div>
   <div class="summary-row"><span>Payment method</span><strong>${booking.paymentMethod}</strong></div>
   <div class="summary-row"><span>Membership benefit</span><strong>${booking.route==='member'?'Checked after sign-in':'—'}</strong></div>
   <div class="summary-row" style="border-top:1px solid #ddd;margin-top:8px;padding-top:12px"><span>Amount due today</span><strong>${booking.price}</strong></div>
  </div>
  <div class="form-group full"><label>Choose payment method</label>
  <div class="payment-choice-grid">
    ${[
      ['Card','Debit or credit card'],
      ['Apple Pay','Fast device checkout'],
      ['Google Pay','Fast device checkout'],
      ['Klarna','Pay with Klarna where available']
    ].map(x=>`<button type="button" class="payment-choice ${x[0]==='Klarna'?'klarna':''} ${booking.paymentMethod===x[0]?'selected':''}" onclick="booking.paymentMethod='${x[0]}';renderBooking()"><strong>${x[0]}</strong><small>${x[1]}</small></button>`).join('')}
  </div>
  </div>
  ${booking.paymentMethod==='Card'?`<div class="form-grid"><div class="form-group full"><label>Cardholder name</label><input placeholder="Name on card"></div></div>`:''}
  ${booking.paymentMethod==='Klarna'?`<div class="notice"><strong>Klarna selected.</strong> In the live website, eligible patients will be transferred into the approved Klarna checkout flow. Availability depends on the service, order value, merchant configuration and Klarna eligibility.</div>`:''}
  <div class="booking-consent">
    <label><input id="termsConsent" type="checkbox"> <span>I have reviewed the <a href="#legal" style="text-decoration:underline">booking, cancellation and refund terms</a> and understand that clinical suitability may still need to be confirmed.</span></label>
    <label><input id="privacyConsent" type="checkbox"> <span>I have reviewed the <a href="#legal" style="text-decoration:underline">privacy and health-data information</a> and consent to the information required to arrange this service being processed.</span></label>
  </div>
  <div class="notice">This preview does not process real payments. Production checkout will use the approved payment gateway and Klarna integration.</div>
  <div id="consentWarning" class="notice danger hide"><strong>Please review the patient terms.</strong> Both consent boxes are required before the live payment step.</div>
  <div style="display:flex;gap:10px;margin-top:18px"><button class="btn btn-outline" onclick="prevBooking()">Back</button><button class="btn btn-gold" style="flex:1" onclick="nextBooking()">${booking.paymentMethod==='Klarna'?'Continue with Klarna':'Confirm Preview Payment'}</button></div>`;
 }
 if(booking.step===5){
  body=`<div class="notice success"><strong>Preview booking confirmed</strong><br>This demonstrates the confirmation state only. No appointment or payment has been created.</div><h3>Your next steps</h3>${progress}
  <div class="summary-box"><div class="summary-row"><span>Booking reference</span><strong>HHT-DEMO-2026</strong></div><div class="summary-row"><span>Service</span><strong>${escapeHtml(booking.route==='join'?(booking.plan||'Health Membership'):(booking.service||'Selected Service'))}</strong></div><div class="summary-row"><span>Payment method</span><strong>${booking.paymentMethod}</strong></div><div class="summary-row"><span>Date and time</span><strong>${booking.date||'[TO CONFIRM]'} ${booking.time||''}</strong></div></div>
  <div class="option-grid"><button class="option"><strong>Add to calendar</strong><small>Calendar integration required</small></button><button class="option"><strong>Preparation information</strong><small>Generated from the service CMS</small></button><button class="option"><strong>Reschedule</strong><small>Booking-system workflow</small></button><button class="option"><strong>Patient portal</strong><small>Secure account area</small></button></div>
  <button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="booking={step:1,route:'oneoff',service:'',practitioner:'First available qualified clinician',date:'',time:'',plan:'',location:'',price:'Contact for price',paymentMethod:'Card'};renderBooking()">Start Another Preview</button>`;
 }
 c.innerHTML=body;
}
function nextBooking(){
 if(booking.step===4){const t=qs('#termsConsent'),p=qs('#privacyConsent');if(t&&p&&(!t.checked||!p.checked)){qs('#consentWarning')?.classList.remove('hide');return;}}
 if(booking.step===1 && booking.route==='oneoff'){const s=qs('#bookService');booking.service=s?.value||booking.service||'Health Check';}
 if(booking.step===2){const si=qs('#serviceInput');if(si){if(booking.route==='join')booking.plan=si.value;else booking.service=si.value;}}
 booking.step=Math.min(5,booking.step+1);renderBooking();
}
function prevBooking(){booking.step=Math.max(1,booking.step-1);renderBooking()}
function memberPage(){
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">Secure patient area</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Membership and patient portal preview</h1><p class="lead">A production portal would show plan status, included benefits, appointments, receipts, preparation documents, secure messages and result notifications.</p></div></section>
 <section class="section"><div class="container"><div class="grid grid-3">
 ${pathCard('♢','Membership status','Plan, renewal date, included reviews and available benefits.','#book?route=member')}
 ${pathCard('▣','Appointments','Upcoming consultations, scans, procedures and rescheduling.','#book')}
 ${pathCard('£','Payments & receipts','Outstanding balances, membership payments and receipts.','#book')}
 </div><div class="notice">A real patient portal requires authenticated access, role-based permissions, audit logging, secure document storage and healthcare data-protection review.</div></div></section>`;
}
function patientInfoPage(section){
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">Patient information & safety</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Everything patients should know before booking</h1><p class="lead">A clear home for provider details, referrals, payments, results, aftercare, accessibility, records, complaints and emergency guidance.</p><div class="hero-actions"><a class="btn btn-primary" href="#book">Book an Appointment</a><a class="btn btn-outline" href="#legal">Privacy & Terms</a></div></div></section>
 <section class="section"><div class="container">
  <div class="safety-banner"><strong>Important:</strong> His & Her Health is not an emergency service. For a life-threatening emergency call 999. Patients with urgent symptoms should use the appropriate NHS urgent-care route. Exact clinical escalation wording must be approved before launch.</div>
  <nav class="info-nav" aria-label="Patient information sections"><a href="#patient-info/provider">Provider & clinicians</a><a href="#patient-info/referrals">Referrals</a><a href="#patient-info/payments">Payments & insurance</a><a href="#patient-info/results">Results & aftercare</a><a href="#patient-info/accessibility">Accessibility</a><a href="#patient-info/complaints">Complaints</a></nav>
  <div class="grid grid-2">
   <article class="card info-card" id="provider"><span class="status-chip">VERIFY BEFORE LAUNCH</span><h3>Provider, CQC status & clinicians</h3><p>Publish the legal healthcare-provider name and regulated-location details where applicable, together with named clinician profiles.</p><ul class="feature-list"><li>CQC registration / regulated activity status [TO CONFIRM]</li><li>Named medical and clinical leadership [TO CONFIRM]</li><li>GMC, NMC, HCPC or other professional registration as applicable</li><li>Clinician role, specialty, experience and consultation locations</li><li>Clinical-review date for patient-facing health content</li></ul></article>
   <article class="card info-card" id="referrals"><span class="pill gold">Clinical pathway</span><h3>Referrals, prescriptions & partner services</h3><p>Patients should be told before payment when a service requires a GP/specialist referral, prior imaging, insurer authorisation or clinical screening.</p><ul class="feature-list"><li>Direct-booking versus referral-required status</li><li>What happens if the service is not clinically suitable</li><li>Prescription policy for online or in-person consultations</li><li>How onward specialist referrals are arranged</li><li>Clear disclosure when diagnostics are delivered by a partner provider</li></ul></article>
   <article class="card info-card" id="payments"><span class="pill gold">Commercial information</span><h3>Self-pay, membership, insurance & Klarna</h3><p>Show the full amount due, what the price includes and who receives payment before checkout.</p><ul class="feature-list"><li>Debit / credit card, Apple Pay and Google Pay</li><li>Klarna where the service and patient are eligible</li><li>Membership benefits and any remaining patient balance</li><li>Private medical insurance direct-billing status [TO CONFIRM]</li><li>Insurer pre-authorisation and reimbursement guidance [TO CONFIRM]</li><li>Deposits, cancellation deadlines, refunds and non-attendance charges</li></ul>${paymentBadges()}</article>
   <article class="card info-card" id="results"><span class="pill green">Continuity of care</span><h3>Results, abnormal findings & aftercare</h3><p>Every service page should state who reviews the result, expected turnaround and how the patient receives the outcome.</p><ul class="feature-list"><li>Secure result/report delivery route</li><li>Expected reporting timeframe by service</li><li>Clinician review included versus available separately</li><li>Escalation process for significant or unexpected findings</li><li>Follow-up appointment, onward referral or GP communication</li><li>Procedure-specific aftercare and recovery instructions</li></ul></article>
   <article class="card info-card" id="accessibility"><span class="pill">Patient access</span><h3>Accessibility, chaperones & reasonable adjustments</h3><p>Make it easy for patients to tell the clinic what they need before attending.</p><ul class="feature-list"><li>Step-free access and accessible facilities by location [TO CONFIRM]</li><li>Interpreter / communication-support arrangements [TO CONFIRM]</li><li>Chaperone policy and how to request one</li><li>Support for hearing, visual, mobility or cognitive needs</li><li>Assistance-dog and carer/companion information</li></ul></article>
   <article class="card info-card" id="complaints"><span class="pill">Governance</span><h3>Consent, records, complaints & safeguarding</h3><p>Patients need a visible route for questions or concerns, with clear handling of confidential health information.</p><ul class="feature-list"><li>Consent and capacity process appropriate to the service</li><li>Health-record retention and secure access information</li><li>Optional consent to share reports with the patient’s NHS GP</li><li>Named complaints contact and response times [TO CONFIRM]</li><li>Safeguarding lead / escalation route [TO CONFIRM]</li><li>How concerns about a partner provider are handled</li></ul></article>
  </div>
 </div></section>`;
 if(section){setTimeout(()=>document.getElementById(section)?.scrollIntoView({behavior:'smooth',block:'start'}),0);}
}

function legalPage(){
 app.innerHTML=`<section class="detail-hero"><div class="container"><span class="eyebrow">Governance and patient information</span><h1 style="font-size:clamp(2.5rem,5vw,4.8rem)">Legal, privacy and clinical review pages</h1><p class="lead">These are required content areas, but final wording must be approved by qualified UK legal, data-protection and clinical professionals.</p></div></section>
 <section class="section"><div class="container">
 ${[
 ['Privacy and health data','Explain lawful processing, special-category health data, retention, sharing and patient rights.'],
 ['Cookies and analytics','Allow patients to reject optional analytics and marketing cookies.'],
 ['Booking, cancellation and refunds','Show deposits, deadlines, non-attendance, refund and rescheduling rules before payment.'],
 ['Clinical governance','Display the legal provider, regulated-provider/CQC status where applicable, medical reviewers, review dates, safeguarding and partner-provider disclosures.'],
 ['Consent, records and GP sharing','Explain consent, record retention, secure access, and whether patients may choose to share results with their NHS GP.'],
 ['Insurance and third-party payment','Explain whether insurers are billed directly, whether authorisation is required, and when patients pay and reclaim themselves.'],
 ['Accessibility and chaperones','Publish location-specific access information, reasonable adjustments, interpreters and chaperone arrangements.'],
 ['Complaints and duty of candour','Provide a named complaints route, expected response times, escalation options and the process for concerns involving partner providers.'],
 ['Emergency and urgent-care guidance','Clearly state that the website is not an emergency service, call 999 for life-threatening emergencies, and publish clinically approved urgent-care signposting.']
 ].map(x=>`<div class="accordion"><button>${x[0]}<span>+</span></button><div class="accordion-content"><p>${x[1]}</p></div></div>`).join('')}
 </div></section>`;activateAccordions();
}

function hhContactPanel(){
 return `<aside class="legacy-side"><span class="launch-badge">His &amp; Her Health · London</span><h3 style="margin-top:16px">Book or ask a question</h3><p>For appointments and general enquiries, contact the H&amp;H team directly.</p><a class="btn btn-gold" href="tel:+447748953000">Call +44 (774) 895 3000</a><a class="btn btn-outline" href="mailto:admin@his-herhealth.com">Email the clinic</a><a class="btn btn-outline" href="https://wa.me/447748953000" target="_blank" rel="noopener">WhatsApp H&amp;H</a><p style="margin-top:18px;font-size:.86rem">Suite 95, 95 Wilton Road, London SW1V 1BZ</p></aside>`;
}
function aboutPage(){
 app.innerHTML=`<section class="legacy-hero"><div class="container"><span class="eyebrow">Who we are</span><h1>His &amp; Her Health</h1><p class="lead">Private, patient-centred care designed around individual health, confidence and long-term wellbeing.</p></div></section>
 <section class="section"><div class="container legacy-content"><div><h2>A connected approach to your care</h2><p>His &amp; Her Health brings medical, preventive, diagnostic, dental-aesthetic and personalised wellbeing pathways into one patient journey. The aim is simple: easier access, clear next steps and care that feels private, respectful and tailored to the individual.</p><div class="legacy-list">${[
 ['Patient-first care','Appointments and recommendations built around your needs, goals and circumstances.'],
 ['Prevention & diagnostics','Health checks, testing and referral pathways designed to identify concerns early.'],
 ['Men’s & women’s health','Focused, discreet services across hormones, fertility, sexual health and life-stage care.'],
 ['Clear follow-up','Results, reviews and onward-care guidance brought into one connected pathway.']
 ].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><div class="callout-contact"><strong>London contact address</strong><p>Suite 95, 95 Wilton Road, London SW1V 1BZ · +44 (774) 895 3000 · admin@his-herhealth.com</p></div></div>${hhContactPanel()}</div></section>`;
}
function lifestylePage(){
 app.innerHTML=`<section class="legacy-hero"><div class="container"><span class="eyebrow">Medical &amp; lifestyle</span><h1>Quality medical care designed around everyday life</h1><p class="lead">General health, preventive reviews, diagnostics and personalised lifestyle support in one easy-to-navigate H&amp;H pathway.</p></div></section>
 <section class="section"><div class="container legacy-content"><div><h2>General health services</h2><p>Use this page as the front door for routine and preventive medical care. Patients can start with a consultation when they are unsure what they need, or move directly to an appropriate health check, blood-test or diagnostic pathway.</p><div class="legacy-list">${[
 ['General check-ups','Routine health reviews, blood pressure, cholesterol and preventive assessment.'],
 ['Women’s health','Hormonal, reproductive, menopause and preventive-care pathways.'],
 ['Men’s health','Prostate, hormone, sexual-health, fertility and preventive pathways.'],
 ['Diagnostic testing','Blood tests, imaging pathways and targeted investigations where clinically suitable.'],
 ['Ongoing health support','Follow-up, results review and structured plans for longer-term health goals.'],
 ['Private GP','Virtual consultation for general concerns, results discussion and next-step guidance.']
 ].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><div class="hero-actions"><a class="btn btn-primary" href="#online-doctor">Private GP</a><a class="btn btn-outline" href="#health-checks">Health Checks</a><a class="btn btn-outline" href="#blood-tests">Blood Tests</a></div></div>${hhContactPanel()}</div></section>`;
}
function dentalPage(){
 app.innerHTML=`<section class="legacy-hero"><div class="container"><span class="eyebrow">Dental aesthetics</span><h1>Confident smiles with a conservative, personalised approach</h1><p class="lead">Cosmetic dental pathways focused on appearance, maintenance and patient comfort.</p></div></section>
 <section class="section"><div class="container legacy-content"><div><h2>Cosmetic dental care</h2><p>The existing H&amp;H dental page is preserved here in the new site language, with treatment information organised into clearer patient pathways rather than a disconnected template page.</p><div class="legacy-list">${[
 ['Professional whitening','Assessment-led whitening and maintenance options designed around the individual.'],
 ['Whitening top-ups','Maintenance pathways for patients who want to preserve a brighter smile.'],
 ['Composite enhancements','Conservative shape and balance improvements using additive techniques where suitable.'],
 ['Refinishing & polishing','Maintenance and surface refinement for existing composite work.'],
 ['Trial smile','A preview-led discussion of possible cosmetic changes before committing to definitive treatment.'],
 ['Aesthetic airflow cleaning','Professional cleaning and stain-removal pathway where clinically appropriate.']
 ].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><div class="notice">Dental services must only be activated online once the treating clinician, regulated provider/location, suitability criteria and final price are confirmed.</div></div>${hhContactPanel()}</div></section>`;
}
function aestheticsPage(){
 app.innerHTML=`<section class="legacy-hero"><div class="container"><span class="eyebrow">Aesthetics</span><h1>Personalised aesthetics with safety and consultation first</h1><p class="lead">A calmer, more premium home for H&amp;H aesthetics information, with suitability, expectations and aftercare made clear before treatment.</p></div></section>
 <section class="section"><div class="container legacy-content"><div><h2>Start with the right consultation</h2><p>The aesthetics section keeps the existing H&amp;H page in the new design system while removing theme-style filler. Each treatment should have its own clinically reviewed page covering suitability, practitioner, risks, preparation, recovery, price and follow-up.</p><div class="legacy-list">${[
 ['Aesthetic consultation','Discuss goals, medical history, suitability and realistic outcomes before treatment.'],
 ['Skin-focused pathways','Personalised options for skin quality, rejuvenation and maintenance where appropriate.'],
 ['Facial aesthetics','Consultation-led options with a natural-results and safety-first approach.'],
 ['Body-focused care','Assessment-led pathways with clear limits, expectations and aftercare.']
 ].map(x=>`<article class="card"><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><div class="notice">No practitioner qualification, treatment claim or regulated status is assumed here. Those details should be published only after verification.</div></div>${hhContactPanel()}</div></section>`;
}
function contactPage(){
 app.innerHTML=`<section class="legacy-hero"><div class="container"><span class="eyebrow">Contact H&amp;H</span><h1>Connect with our care team</h1><p class="lead">Appointments, general questions and clinic information.</p></div></section><section class="section"><div class="container"><div class="grid grid-3"><article class="card"><h3>London</h3><p>Suite 95, 95 Wilton Road<br>London SW1V 1BZ</p></article><article class="card"><h3>Telephone</h3><p><a href="tel:+447748953000">+44 (774) 895 3000</a></p><a class="btn btn-primary" href="tel:+447748953000">Call Now</a></article><article class="card"><h3>Email</h3><p><a href="mailto:admin@his-herhealth.com">admin@his-herhealth.com</a></p><a class="btn btn-outline" href="mailto:admin@his-herhealth.com">Email H&amp;H</a></article></div></div></section>`;
}

function activateAccordions(){
 qsa('.accordion button').forEach(b=>b.addEventListener('click',()=>{const a=b.parentElement;a.classList.toggle('open');b.setAttribute('aria-expanded',a.classList.contains('open'))}));
}
function homeSearch(){
 const s=qs('#homeSearch').value.trim(); if(!s){location.hash='#services';return}
 location.hash='#health-checks';setTimeout(()=>{const el=qs('#dirSearch');if(el){el.value=s;el.dispatchEvent(new Event('input'))}},100);
}
function serviceSearch(){
 const s=qs('#serviceSearch').value.trim();location.hash='#health-checks';setTimeout(()=>{const el=qs('#dirSearch');if(el){el.value=s;el.dispatchEvent(new Event('input'))}},100);
}
function render(){
 window.scrollTo({top:0,behavior:'instant'});
 const p=routeParts(); const r=p[0]||'home';
 qsa('.nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${r}`));
 if(r==='home')home();
 else if(r==='mens')simpleHub('mens');
 else if(r==='womens')simpleHub('womens');
 else if(r==='plans')plansPage();
 else if(r==='health-checks')directoryPage('health');
 else if(r==='imaging')directoryPage('imaging');
 else if(r==='blood-tests')bloodPage();
 else if(r==='services')servicesPage();
 else if(r==='online-doctor')onlineDoctor();
 else if(r==='locations')locationsPage();
 else if(r==='procedures')proceduresPage();
 else if(r==='book')bookPage();
 else if(r==='member')memberPage();
 else if(r==='patient-info')patientInfoPage(p[1]);
 else if(r==='legal')legalPage();
 else if(r==='about')aboutPage();
 else if(r==='lifestyle')lifestylePage();
 else if(r==='dental')dentalPage();
 else if(r==='aesthetics')aestheticsPage();
 else if(r==='contact')contactPage();
 else if(r==='detail')detailPage(p[1],p[2]);
 else home();
 document.getElementById('mobileMenu').classList.remove('open');
}

function applyPathRoute(){
 if(location.hash) return;
 const path=location.pathname.replace(/\/+$/,'')||'/';
 const map={
  '/':'home','/about':'about','/lifestyle':'lifestyle','/dental':'dental','/aesthetics':'aesthetics',
  '/book-appointment':'book','/services/men':'mens','/services/women':'womens',
  '/services':'services','/contact':'contact','/health-checks':'health-checks','/blood-tests':'blood-tests',
  '/imaging':'imaging','/private-gp':'online-doctor','/locations':'locations','/health-plans':'plans',
  '/patient-information':'patient-info'
 };
 const target=map[path];
 if(target){history.replaceState(null,'',location.pathname+location.search+'#'+target);}
}
applyPathRoute();

const mobileToggleBtn = document.getElementById('mobileToggle');
const handleMobileToggle = () => { const m = document.getElementById('mobileMenu'); if (m) m.classList.toggle('open'); };
if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', handleMobileToggle);
window.addEventListener('hashchange', render);
render();

return function cleanupLegacyApp(){
  if (mobileToggleBtn) mobileToggleBtn.removeEventListener('click', handleMobileToggle);
  window.removeEventListener('hashchange', render);
};

}
