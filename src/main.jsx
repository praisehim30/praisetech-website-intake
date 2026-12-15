import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Globe2, Menu, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import './styles.css';

const websiteTypes = [
  { id: 'corporate', title: 'Corporate / Business', desc: 'Company, agency, NGO or professional organisation website.' },
  { id: 'cms', title: 'CMS-based website', desc: 'A website your team can update without coding.' },
  { id: 'ecommerce', title: 'E-commerce / Online Store', desc: 'Sell products or services and manage orders.' },
  { id: 'blog', title: 'Blog / News / Magazine', desc: 'Publish articles, news, interviews and features.' },
  { id: 'booking', title: 'Booking / Reservation', desc: 'Accept room, appointment, event or service bookings.' },
  { id: 'education', title: 'Education / E-learning', desc: 'Courses, student services, training or examinations.' },
  { id: 'portal', title: 'Web Application / Portal', desc: 'User accounts, dashboards and personalised services.' },
  { id: 'landing', title: 'Landing Page', desc: 'A focused page for a product, campaign or event.' },
  { id: 'portfolio', title: 'Portfolio / Personal', desc: 'Showcase your work, profile and achievements.' },
  { id: 'custom', title: 'Custom / Not sure yet', desc: 'Something different or a project you need help defining.' },
];

const details = {
  corporate: { label: 'Corporate / Business', prompts: ['What kind of organisation is this?', 'What should visitors do on the website?'], options: [['Company / SME','Consultancy / Professional services','NGO / Non-profit','Technology / Agency','Government / Institution','Other'], ['Contact us','Request a quotation','View services / projects','Become a member','Download documents','Other']], features: ['Service pages','Company profile','Team / management profiles','Testimonials','Portfolio / case studies','Careers page','Enquiry / quote request form','Document downloads'] },
  cms: { label: 'CMS-based website', prompts: ['Which kind of CMS website do you need?', 'Who will update the website content?'], options: [['Corporate','Hotel / Hospitality','School / Educational institution','Church / Religious organisation','Hospital / Healthcare','NGO / Non-profit','Real estate','Government / Institutional','Other'], ['I will manage it','My staff will manage it','Praisetech will manage it','Multiple administrators']], features: ['Admin dashboard','Page editing','Blog / news management','Media library','Multiple administrator accounts','User roles and permissions','Content approval workflow'] },
  ecommerce: { label: 'E-commerce / Online Store', prompts: ['What will you sell?', 'Approximately how many products will you list at launch?', 'How should customers pay?'], options: [['Fashion / Clothing','Electronics','Food / Grocery','Beauty / Skincare','Digital products','General products','Other'], ['1–20','21–100','101–500','More than 500','Not sure'], ['Paystack','Flutterwave','Bank transfer','Cash on delivery','Multiple payment methods','Not sure yet']], features: ['Product catalogue','Shopping cart','Customer accounts','Order management','Inventory management','Discounts / coupons','Shipping / delivery options','Order notifications','Sales reports'] },
  blog: { label: 'Blog / News / Magazine', prompts: ['What type of publication is it?', 'Who will publish articles?', 'How frequently will you publish?'], options: [['News publication','Technology magazine','Entertainment blog','Educational / Research publication','Lifestyle / Personal blog','Industry publication','Other'], ['One author','Multiple authors / contributors','Editorial team'], ['Daily','Several times a week','Weekly','Monthly','Occasionally']], features: ['Article categories and tags','Author profiles','Search and archives','Featured articles','Comments / reader engagement','Editorial roles','Scheduled publishing','Newsletter subscription','Advertising placements','Social sharing'] },
  booking: { label: 'Booking / Reservation', prompts: ['What will visitors book?', 'Do you need online payment during booking?', 'Who should manage bookings?'], options: [['Hotel rooms','Appointments','Events / Tickets','Travel / Tours','Restaurant tables','Other services'], ['Yes','No','Payment deposit only','Not sure'], ['I will manage bookings','My staff will manage bookings','Customers should self-manage']], features: ['Availability calendar','Booking form','Booking confirmation','Booking management dashboard','Room / service categories','Automated email notifications','Customer accounts','Payment integration'] },
  education: { label: 'Education / E-learning', prompts: ['What kind of education platform do you need?', 'Who will use the platform?'], options: [['School website','Online courses / LMS','Student portal','Training and certification','Online examination','Other'], ['Students and applicants','Students and lecturers','Instructors and learners','Staff and administrators']], features: ['Course catalogue','Student registration','Student dashboard','Learning materials','Online tests / quizzes','Results / grades','Certificates','Instructor dashboard','Payment for courses','Live class integration'] },
  portal: { label: 'Web Application / Portal', prompts: ['What should users be able to do?', 'Who will have access?'], options: [['Create accounts and sign in','Manage personal information','Submit and track applications','Access records / reports','Communicate with other users','Manage business operations','Other'], ['Public users','Registered members only','Staff / internal team','Different user roles']], features: ['User registration / login','User dashboard','Admin dashboard','Role-based permissions','Database records','File uploads','Notifications','Search and filters','Reports / analytics','API integration'] },
  landing: { label: 'Landing Page', prompts: ['What are you promoting?', 'What action should visitors take?'], options: [['Product','Service','Event','Campaign','Business launch','Other'], ['Call / WhatsApp','Submit an enquiry','Register','Make a purchase','Download a resource','Other']], features: ['Lead capture form','WhatsApp button','Call-to-action sections','Testimonials','Countdown timer','Analytics tracking'] },
  portfolio: { label: 'Portfolio / Personal', prompts: ['Whose portfolio is this?', 'What do you want to showcase?'], options: [['Individual','Creative professional','Consultant','Team / Agency'], ['Biography and experience','Projects / case studies','Services','Testimonials','Resume / CV','Publications / achievements']], features: ['Project gallery','Downloadable CV','Testimonials','Contact form','Blog / insights','Booking / consultation link'] },
  custom: { label: 'Custom project', prompts: ['Describe what you want the website or platform to do.', 'Do you have an example or reference?'], options: [[], []], features: ['User accounts','Admin dashboard','Online payments','Booking','Content publishing','Database','Third-party integrations','Other'] },
};

const generalFeatures = ['Mobile-responsive design','Contact form','WhatsApp integration','Google Maps','Social media links','Newsletter subscription','Live chat / chatbot','Image and video gallery','Search functionality','Basic SEO setup'];
const pages = ['Home','About Us','Services','Products','Shop','Blog / News','Individual article pages','Projects / Portfolio','Gallery','Testimonials','Our Team','FAQs','Contact Us','Careers','Events','Membership / Registration','Login / User Dashboard','Privacy Policy','Terms and Conditions'];
const materials = ['Logo','Business profile','About Us text','Products / services list','Product images','Office / business photos','Team photographs','Contact details','Social media links','Testimonials','Existing articles','Brand colours / guidelines'];

function Field({ label, hint, children, required=false }) { return <div className="field"><label>{label}{required && <span className="req"> *</span>}</label>{hint && <small>{hint}</small>}{children}</div> }
function TextInput({ value, onChange, placeholder, type='text', required=false }) { return <input type={type} value={value || ''} onChange={e=>onChange(e.target.value)} placeholder={placeholder} required={required} /> }
function TextArea({ value, onChange, placeholder, rows=3 }) { return <textarea rows={rows} value={value || ''} onChange={e=>onChange(e.target.value)} placeholder={placeholder} /> }
function Choices({ options, value=[], onChange, multi=false }) {
  const current = Array.isArray(value) ? value : (value ? [value] : []);
  return <div className="choices">{options.map(option => <button type="button" key={option} className={`choice ${current.includes(option)?'selected':''}`} onClick={()=>onChange(multi ? (current.includes(option)?current.filter(x=>x!==option):[...current,option]) : (current[0]===option?[]:[option]))}><span className="checkmark">{current.includes(option)&&<Check size={13}/>}</span>{option}</button>)}</div>;
}
function formatProjectReport(p){
  const lines=[
    'PRAISETECH CREATIVE HUB — WEBSITE PROJECT REQUEST',
    '=================================================',
    '',
    'CLIENT DETAILS',
    'Name: '+(p.fullName||'Not provided'),
    'Business: '+(p.businessName||'Not provided'),
    'Email: '+(p.email||'Not provided'),
    'Phone: '+(p.phone||'Not provided'),
    'Location: '+(p.address||'Not provided'),
    'Industry: '+(p.industry||'Not provided'),
    'Existing website: '+(p.existingWebsite||'Not provided'),
    'Social links: '+(p.socialLinks||'Not provided'),
    '', 'PROJECT OVERVIEW',
    'Website type: '+(p.websiteTypeLabel||'Not provided'),
    'Goals: '+((p.goals||[]).join(', ')||'Not specified'),
    'Audience: '+(p.audience||'Not specified'),
    'Objective: '+(p.objective||p.customDescription||'Not specified'),
    'Type-specific answers: '+Object.entries(p.typeAnswers||{}).map(([k,v])=>((details[p.websiteType]?.prompts?.[Number(k)]||('Question '+(Number(k)+1)))+': '+(Array.isArray(v)?v.join(', '):v))).join(' | '),
    'Reference links: '+(p.referenceLinks||'Not provided'),
    '', 'PAGES & FEATURES',
    'Pages: '+((p.pages||[]).join(', ')||'Not specified'),
    'Features: '+((p.selectedFeatures||[]).join(', ')||'Not specified'),
    'Other requirements: '+(p.otherFeatures||'None supplied'),
    'Payment integration: '+(p.paymentRequired||'Not specified'),
    'Payment providers: '+((p.paymentProviders||[]).join(', ')||'Not specified'),
    '', 'CONTENT & DESIGN',
    'Available materials: '+((p.materials||[]).join(', ')||'Not specified'),
    'Content writing: '+(p.contentWriting||'Not specified'),
    'Logo / graphics: '+(p.graphics||'Not specified'),
    'Colours: '+(p.colours||'Not specified'),
    'Design style: '+(p.designStyle||'Not specified'),
    'Avoid: '+(p.avoid||'Not specified'),
    '', 'DOMAIN & DELIVERY',
    'Owns domain: '+(p.ownsDomain||'Not specified'),
    'Domain name: '+(p.domainName||'Not provided'),
    'Owns hosting: '+(p.ownsHosting||'Not specified'),
    'Hosting assistance: '+(p.hostingHelp||'Not specified'),
    'Preferred extension: '+(p.domainExtension||'Not specified'),
    'Preferred start: '+(p.startDate||'Not specified'),
    'Deadline: '+(p.deadline||'Not specified'),
    'Content readiness: '+(p.contentStatus||'Not specified'),
    'Additional information: '+(p.additional||'None supplied'),
    '', 'ADMINISTRATIVE',
    'Quotation status: Pending review',
    'Submitted: '+(p.submittedAt||new Date().toISOString()),
    '', 'This report was generated from the client’s submitted project requirements.'
  ];
  return lines.join('\n');
}

function App(){
  const [step,setStep]=useState(0); const [submitted,setSubmitted]=useState(false); const [sending,setSending]=useState(false); const [error,setError]=useState('');
  const [data,setData]=useState({});
  const set=(key,val)=>setData(prev=>({...prev,[key]:val}));
  const type= data.websiteType || ''; const config=details[type];
  const steps=['Your details','Website type','Project goals','Pages & features','Content, design & launch'];
  const progress=((step+1)/steps.length)*100;
  const selectedFeatures=useMemo(()=>[...(data.generalFeatures||[]),...(data.typeFeatures||[])],[data.generalFeatures,data.typeFeatures]);
  const next=()=>{setError(''); if(step===0 && (!data.fullName || !data.email || !data.phone)){setError('Please provide your name, email address and phone number.');return;} if(step===1 && !type){setError('Please select the website type that best describes your project.');return;} setStep(s=>Math.min(4,s+1));window.scrollTo({top:0,behavior:'smooth'});};
  const back=()=>{setError('');setStep(s=>Math.max(0,s-1));window.scrollTo({top:0,behavior:'smooth'});};
  async function submit(e){e.preventDefault();setSending(true);setError('');
    const payload={...data,websiteTypeLabel:config?.label||type,typePrompts:config?.prompts||[],selectedFeatures,submittedAt:new Date().toISOString()};
    const body=new URLSearchParams(); body.set('form-name','website-project-request');body.set('client_name',data.fullName||'');body.set('email',data.email||'');body.set('phone',data.phone||'');body.set('business_name',data.businessName||'');body.set('website_type',config?.label||type);body.set('project_report',formatProjectReport(payload));
    try {
      // Netlify Forms remains the primary intake route while Resend is optional.
      // This lets clients submit successfully even when no verified sending domain is configured.
      const formResponse=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});
      if(!formResponse.ok) throw new Error('The project request could not be saved.');
      // If Resend is configured, send the branded HTML email as an enhancement.
      // If it is not configured yet, the Netlify notification still delivers the readable report.
      try {
        await fetch('/.netlify/functions/send-project-request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({payload})});
      } catch (emailError) {
        console.warn('Branded email unavailable; Netlify form notification remains active:', emailError);
      }
      setSubmitted(true);
    }
    catch(err){setError('We could not submit your request. Please check your connection or contact Praisetech directly.');}
    finally{setSending(false);}
  }
  if(submitted) return <main className="success-wrap"><div className="success-card"><div className="success-icon"><CheckCircle2 size={42}/></div><p className="eyebrow">REQUEST RECEIVED</p><h1>Thank you, {data.fullName?.split(' ')[0] || 'there'}.</h1><p>Your website project request has been submitted to Praisetech Creative Hub. We will review your requirements and contact you to discuss the project scope and quotation.</p><div className="summary-mini"><b>Selected project</b><span>{config?.label}</span><b>Next step</b><span>Scope review & quotation</span><small>Our team will contact you after reviewing your requirements.</small></div><button className="primary" onClick={()=>{setData({});setStep(0);setSubmitted(false)}}>Submit another request <ArrowRight size={17}/></button><p className="footer-note">Praisetech Creative Hub · Building digital experiences. Empowering businesses.</p></div></main>;
  return <div className="app-shell"><header className="topbar"><a className="brand" href="#top"><span className="brand-mark">P</span><span>PRAISETECH<small>CREATIVE HUB</small></span></a><span className="top-tag"><ShieldCheck size={15}/> PROJECT INTAKE</span></header>
    <main id="top" className="layout"><section className="intro"><p className="eyebrow">LET'S BUILD SOMETHING GREAT</p><h1>Tell us about your <em>website project.</em></h1><p>Share a few details about your business and what you need. We'll review your requirements and prepare a quotation that fits your project.</p><div className="trust-row"><span><Smartphone size={16}/> Mobile-friendly</span><span><Globe2 size={16}/> Modern web standards</span><span><Sparkles size={16}/> Tailored solutions</span></div></section>
    <section className="form-panel"><div className="form-head"><div><span className="step-count">STEP {step+1} OF 5</span><h2>{steps[step]}</h2></div><span className="percent">{Math.round(progress)}%</span></div><div className="progress"><span style={{width:`${progress}%`}}/></div>
    <form onSubmit={e=>{e.preventDefault(); if(step<4)next();else submit(e)}}>
      {step===0 && <div className="step-content"><p className="section-intro">First, let us know who we're working with.</p><div className="two-col"><Field label="Full name" required><TextInput value={data.fullName} onChange={v=>set('fullName',v)} placeholder="Your full name"/></Field><Field label="Business / organisation name"><TextInput value={data.businessName} onChange={v=>set('businessName',v)} placeholder="Business name (if applicable)"/></Field></div><div className="two-col"><Field label="Email address" required><TextInput type="email" value={data.email} onChange={v=>set('email',v)} placeholder="you@example.com"/></Field><Field label="Phone / WhatsApp number" required><TextInput value={data.phone} onChange={v=>set('phone',v)} placeholder="+234 ..."/></Field></div><div className="two-col"><Field label="Business address / location"><TextInput value={data.address} onChange={v=>set('address',v)} placeholder="City, state, country"/></Field><Field label="Industry / business category"><TextInput value={data.industry} onChange={v=>set('industry',v)} placeholder="e.g. Hospitality, education"/></Field></div><Field label="Existing website (if any)"><TextInput value={data.existingWebsite} onChange={v=>set('existingWebsite',v)} placeholder="https://"/></Field><Field label="Social media links (optional)"><TextArea value={data.socialLinks} onChange={v=>set('socialLinks',v)} placeholder="Instagram, Facebook, LinkedIn, etc."/></Field></div>}
      {step===1 && <div className="step-content"><p className="section-intro">Choose the closest match. We'll ask more specific questions based on your selection.</p><div className="type-grid">{websiteTypes.map(t=><button type="button" key={t.id} className={`type-card ${type===t.id?'active':''}`} onClick={()=>{set('websiteType',t.id);set('typeFeatures',[]);set('typeAnswers',{});}}><span className="radio-dot"/><b>{t.title}</b><small>{t.desc}</small></button>)}</div>{type==='cms' && <Field label="Which CMS platform do you prefer?" hint="Choose one if you have a preference."><Choices options={['WordPress','Wix','Webflow','No preference / Please advise']} value={data.cmsPlatform} onChange={v=>set('cmsPlatform',v[0]||'')}/></Field>}{type==='custom' && <Field label="Briefly describe your idea"><TextArea value={data.customDescription} onChange={v=>set('customDescription',v)} placeholder="What should the platform help people do?"/></Field>}</div>}
      {step===2 && <div className="step-content"><p className="section-intro">Help us understand the purpose and expected outcome.</p>{config && config.prompts.map((prompt,i)=><Field key={prompt} label={prompt} required><Choices options={config.options[i]||[]} value={data.typeAnswers?.[i]||[]} onChange={v=>set('typeAnswers',{...(data.typeAnswers||{}),[i]:v})}/></Field>)}<Field label="What is the main goal of this website?" required><Choices multi options={['Promote my business / organisation','Sell products or services','Publish content / news','Receive bookings','Deliver online learning','Manage users / members','Showcase work / portfolio','Other']} value={data.goals} onChange={v=>set('goals',v)}/></Field><Field label="Who is your target audience?"><TextArea value={data.audience} onChange={v=>set('audience',v)} placeholder="Describe the people who will use or visit the website."/></Field><Field label="What should the website help you achieve?"><TextArea value={data.objective} onChange={v=>set('objective',v)} placeholder="Tell us about the problem you want the website to solve."/></Field><Field label="Do you have a reference website you like?"><Choices options={['Yes','No','I have a few examples']} value={data.hasReference} onChange={v=>set('hasReference',v[0]||'')}/></Field>{['Yes','I have a few examples'].includes(data.hasReference)&&<Field label="Share the reference website link(s)"><TextArea value={data.referenceLinks} onChange={v=>set('referenceLinks',v)} placeholder="Paste website links and tell us what you like about them."/></Field>}</div>}
      {step===3 && <div className="step-content"><p className="section-intro">Select the pages and features you think you'll need. We can help refine the scope.</p><Field label="Which pages should the website include?" hint="Select all that apply."><Choices multi options={pages} value={data.pages} onChange={v=>set('pages',v)}/></Field><Field label={`Features relevant to your ${config?.label||'website'}`}><Choices multi options={config?.features||[]} value={data.typeFeatures} onChange={v=>set('typeFeatures',v)}/></Field><Field label="General website features"><Choices multi options={generalFeatures} value={data.generalFeatures} onChange={v=>set('generalFeatures',v)}/></Field>{(type==='ecommerce'||type==='booking')&&<Field label="Do you require payment gateway integration?" hint="Payment gateway setup and provider transaction fees may be quoted separately."><Choices options={['Yes','No','Not sure yet']} value={data.paymentRequired} onChange={v=>set('paymentRequired',v[0]||'')}/></Field>}{type==='ecommerce'&&<Field label="Preferred payment provider (if known)"><Choices multi options={['Paystack','Flutterwave','Interswitch','Bank transfer','Other / Not sure']} value={data.paymentProviders} onChange={v=>set('paymentProviders',v)}/></Field>}<Field label="Any other feature or page not listed?"><TextArea value={data.otherFeatures} onChange={v=>set('otherFeatures',v)} placeholder="Describe anything else you need."/></Field></div>}
      {step===4 && <div className="step-content"><p className="section-intro">Tell us what content and design materials are already available.</p><Field label="Which materials do you already have?" hint="Select all that apply."><Choices multi options={materials} value={data.materials} onChange={v=>set('materials',v)}/></Field><Field label="Do you need help writing website content?"><Choices options={['Yes','No','Not sure']} value={data.contentWriting} onChange={v=>set('contentWriting',v[0]||'')}/></Field><Field label="Do you need logo or graphic design?" ><Choices options={['Yes','No','Not sure']} value={data.graphics} onChange={v=>set('graphics',v[0]||'')}/></Field><Field label="Preferred website colours"><TextInput value={data.colours} onChange={v=>set('colours',v)} placeholder="e.g. Navy blue, white and gold"/></Field><Field label="Preferred design style"><Choices options={['Modern and minimalist','Corporate and professional','Creative and interactive','Elegant and premium','Bold and colourful','Simple and functional','Please recommend']} value={data.designStyle} onChange={v=>set('designStyle',v[0]||'')}/></Field><Field label="Anything you do not want in the design?"><TextArea value={data.avoid} onChange={v=>set('avoid',v)} placeholder="Optional"/></Field><p className="section-intro">A few final details to help us plan delivery.</p><Field label="Do you already own a domain name?"><Choices options={['Yes','No','Not sure']} value={data.ownsDomain} onChange={v=>set('ownsDomain',v[0]||'')}/></Field>{data.ownsDomain==='Yes'&&<Field label="Your domain name"><TextInput value={data.domainName} onChange={v=>set('domainName',v)} placeholder="yourbusiness.com"/></Field>}<Field label="Do you already have web hosting?"><Choices options={['Yes','No','Not sure']} value={data.ownsHosting} onChange={v=>set('ownsHosting',v[0]||'')}/></Field><Field label="Would you like Praisetech to handle domain and hosting?" ><Choices options={['Yes','No','I need advice']} value={data.hostingHelp} onChange={v=>set('hostingHelp',v[0]||'')}/></Field><Field label="Preferred domain extension"><Choices options={['.com','.com.ng','.ng','.org','.org.ng','.edu.ng','No preference']} value={data.domainExtension} onChange={v=>set('domainExtension',v[0]||'')}/></Field><Field label="When would you like the project to start?"><Choices options={['As soon as possible','Within 2–4 weeks','Within 1–3 months','Just making enquiries']} value={data.startDate} onChange={v=>set('startDate',v[0]||'')}/></Field><Field label="Do you have a specific launch deadline?"><TextInput value={data.deadline} onChange={v=>set('deadline',v)} placeholder="Optional date or timeframe"/></Field><Field label="Are your website contents ready?" ><Choices options={['Yes, all content is ready','Some content is ready','No, I need help preparing it']} value={data.contentStatus} onChange={v=>set('contentStatus',v[0]||'')}/></Field><Field label="Additional information"><TextArea value={data.additional} onChange={v=>set('additional',v)} placeholder="Anything else we should know?"/></Field><p className="section-intro">Review your details before sending your request to our team.</p><div className="review-block"><h3>Client</h3><p><b>{data.fullName}</b> · {data.businessName||'No business name supplied'}</p><p>{data.email} · {data.phone}</p></div><div className="review-block"><h3>Website project</h3><p><b>{config?.label}</b></p><p>{(data.goals||[]).join(' · ')||'No goals selected'}</p><p>{data.objective||data.customDescription||'No additional description supplied'}</p></div><div className="review-block"><h3>Pages & features</h3><p>{(data.pages||[]).join(' · ')||'No pages selected'}</p><p>{selectedFeatures.join(' · ')||'No additional features selected'}</p></div><div className="review-block"><h3>Project timing</h3><p>{data.startDate||'Not specified'} · Deadline: {data.deadline||'Flexible'}</p></div><div className="consent"><input id="confirm" type="checkbox" checked={!!data.confirm} onChange={e=>set('confirm',e.target.checked)}/><label htmlFor="confirm">I confirm that the information provided is accurate. I understand that Praisetech will review my requirements and provide a quotation based on the agreed project scope.</label></div></div>}
      {error&&<div className="error-msg">{error}</div>}
      <div className="form-actions">{step>0&&<button type="button" className="back-btn" onClick={back}><ArrowLeft size={17}/> Back</button>}<button type="submit" className="primary" disabled={sending || (step===4&&!data.confirm)}>{step===4?(sending?'Submitting...':'Submit project request'):<>Continue <ArrowRight size={17}/></>}</button></div>
    </form><p className="privacy-note"><ShieldCheck size={14}/> Your project information is used to assess your request and prepare a quotation.</p></section></main><footer className="site-footer"><span>© {new Date().getFullYear()} Praisetech Creative Hub</span><span>Building digital experiences. Empowering businesses.</span></footer></div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
