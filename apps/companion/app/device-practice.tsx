'use client';
import {useLayoutEffect,useReducer,useRef,useState} from 'react';
import {initialPractice,practiceCards,stepPractice} from '../lib/device-practice.mjs';

type DeviceChoice = 'phone' | 'rotary' | 'keyboard' | 'tablet';
export default function DevicePractice({onOpenWorkspace}:{onOpenWorkspace:()=>void}){
 const [state,dispatch]=useReducer(stepPractice,undefined,initialPractice);
 const [choice,setChoice]=useState<DeviceChoice>('phone');
 const [sender,setSender]=useState<'phone'|'rotary'>('phone');
 const focusTarget=useRef<string|null>(null);
 useLayoutEffect(()=>{if(focusTarget.current){document.getElementById(focusTarget.current)?.focus();focusTarget.current=null;}},[choice,sender]);
 const current=practiceCards[state.index],receipt=state.receipt;
 const deviceChoices: {id:DeviceChoice;title:string;detail:string;symbol:string}[] = [
  {id:'phone',title:'Retro slider phone',detail:'2 / 8 choose · 5 review · 0 back',symbol:'▣'},
  {id:'rotary',title:'Socialite rotary',detail:'Turn, press, preview and approve',symbol:'◉'},
  {id:'keyboard',title:'Curator keyboard',detail:'Enter accepts · Escape declines',symbol:'⌨'},
  {id:'tablet',title:'Tablet review',detail:'Review the receipt and notes',symbol:'▤'},
 ];
 function chooseDevice(next:DeviceChoice){
  const target=next==='keyboard'?'practice-curator-heading':next==='tablet'?'practice-review-title':'practice-sender-heading';
  if(choice===next){document.getElementById(target)?.focus();return;}
  focusTarget.current=target;
  setChoice(next);
  if(next==='phone'||next==='rotary')setSender(next);
 }
 function phoneKey(key:string){
  if(frozen)return;
  if(key==='2')dispatch({type:'turn',delta:-1});
  else if(key==='8')dispatch({type:'turn',delta:1});
  else if(key==='5')dispatch({type:'review'});
  else if(key==='0')dispatch({type:'back'});
 }

 const frozen=!!receipt;
 return <section className="device-practice" aria-labelledby="device-practice-title">
  <header className="device-practice-intro">
  <div className="practice-intro-copy"><p className="eyebrow">PIXIE · FIELD WORKBENCH</p>
   <h1 id="device-practice-title">Choose your device. Keep the thread.</h1>
   <p>Pick up where you left off, or learn the controls before using a real device. One workbench, different ways in.</p>
   <div className="practice-route-actions"><button type="button" className="primary" onClick={onOpenWorkspace}>Open my regular workspace →</button><a href="#practice-choices">Try a virtual device ↓</a></div>
   <p className="note">The lab uses fictional, browser-only practice. No hardware pairing, account, actual communication or saved project.</p>
  </div>
  <figure className="practice-hero-art"><img src="./phuck-slider-guide.webp" width="1000" height="667" alt="Phuck Godfellow, gold-yellow comic character in a black cyberpunk coat and amber glasses, holding a vintage curved mobile phone with a green screen."/><figcaption>Phuck Godfellow · original costume and legacy-handset concept, AI-assisted illustration. Not a real product or film affiliation.</figcaption></figure>
  </header>
  <section className="practice-choices" id="practice-choices" aria-labelledby="practice-choices-title"><p className="eyebrow">01 · CHOOSE YOUR INPUT</p><h2 id="practice-choices-title">How would you like to practice?</h2>
   <div className="practice-choice-grid" role="group" aria-label="Choose virtual device">{deviceChoices.map(d=><button key={d.id} type="button" aria-pressed={choice===d.id} onClick={()=>chooseDevice(d.id)}><span className="practice-choice-symbol" aria-hidden="true">{d.symbol}</span><strong>{d.title}</strong><span>{d.detail}</span></button>)}</div>
   <p>Choose a sender, review the exact fictional card, then accept or decline it with Curator. Tablet review shows the result. You can switch input without losing the current practice receipt.</p>
  </section>
  <div className="device-practice-status"><button type="button" aria-pressed={state.online} onClick={()=>dispatch({type:'connection'})}>Simulated connection: {state.online?'online':'offline'}</button><button type="button" onClick={()=>dispatch({type:'clear'})}>Clear practice / start again</button><p role="status" aria-live="polite">{state.notice}</p></div>
  <div className="device-practice-grid">
   <article className={`practice-device socialite ${sender==='phone'?'practice-retro':''}`}><p className="eyebrow">{sender==='phone'?'PHUCK · LEGACY KEYPAD STUDY':'SOCIALITE · GRAD STUDENT'}</p><h2 id="practice-sender-heading" tabIndex={-1}>{sender==='phone'?'Retro slider handset':'T-Embed rotary'}</h2><p>{sender==='phone'?'Tap the virtual keys or focus a keypad button and use 2, 8, 5 or 0 on your keyboard. This is a modern browser mapping, not verified original handset firmware.':'Turn to choose, then press to review.'}</p>
    <div className={sender==='phone'?'practice-handset-shell':'practice-rotary-shell'}>{sender==='phone'&&<span className="practice-handset-earpiece" aria-hidden="true"/>}<div className="practice-screen" aria-label={sender==='phone'?'Retro handset screen':'Socialite screen'}><p className="eyebrow">Card {state.index+1} of {practiceCards.length}</p><h3>{current.title}</h3>{state.preview?<><p>{current.detail}</p><p><strong>Only the title and detail above.</strong> A simulated receipt identifier is added at handoff.</p></>:<p>{sender==='phone'?'Press 5 to preview exactly what would be shared. 2 and 8 change the card.':'Press the dial to preview exactly what would be shared. When a rotary control is focused, Left and Right also turn it.'}</p>}</div>
    {sender==='phone'?<div className="practice-phone-keypad" role="group" aria-label="Virtual slider keypad" onKeyDown={e=>{if(['2','8','5','0'].includes(e.key)){e.preventDefault();phoneKey(e.key);}}}>{['1','2','3','4','5','6','7','8','9','*','0','#'].map(key=>{const label=({'2':'Previous','5':'Review','8':'Next','0':'Back'} as Record<string,string>)[key];return label?<button key={key} type="button" disabled={frozen||(key==='0'&&!state.preview)} onClick={()=>phoneKey(key)}><strong>{key}</strong><span>{label}</span></button>:<span key={key} className="practice-inert-key" aria-hidden="true">{key}</span>;})}</div>:<div className="practice-dial" role="group" aria-label="Virtual rotary controls" onKeyDown={e=>{if(!frozen&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();dispatch({type:'turn',delta:e.key==='ArrowLeft'?-1:1});}}}><button type="button" disabled={frozen} onClick={()=>dispatch({type:'turn',delta:-1})}>↶ Previous</button><button className="practice-dial-press" type="button" disabled={frozen} onClick={()=>dispatch({type:'review'})}>Press<br/>Review</button><button type="button" disabled={frozen} onClick={()=>dispatch({type:'turn',delta:1})}>Next ↷</button></div>}</div>
    <div className="practice-actions"><button type="button" disabled={!state.preview||frozen} onClick={()=>dispatch({type:'back'})}>Back</button><button type="button" className="primary" disabled={!state.preview||frozen} onClick={()=>dispatch({type:'share'})}>Approve simulated share</button><button type="button" disabled={!receipt} onClick={()=>dispatch({type:'retry'})}>Retry receipt</button></div>
   </article>
   <article className="practice-device curator"><p className="eyebrow">CURATOR · PIXIE</p><h2 id="practice-curator-heading" tabIndex={-1}>Cardputer ADV keys</h2><p>Inspect the offer. Type only after accepting. Focus these action keys to use Escape for decline.</p>
    <div className="practice-screen" aria-label="Curator screen">{!receipt||receipt.status==='pending'?<><p className="eyebrow">INBOX · EMPTY</p><h3>No offer received</h3><p>{receipt?'The sender’s offer is pending.':'Waiting for an explicitly approved offer.'}</p></>:<><p className="eyebrow">{receipt.id} · {receipt.status}</p><h3>{receipt.payload.title}</h3><p>{receipt.payload.detail}</p></>}</div>
    <div className="practice-keys" role="group" aria-label="Virtual Cardputer action keys" onKeyDown={e=>{if(e.key==='Escape'&&receipt?.status==='offered'){e.preventDefault();e.stopPropagation();dispatch({type:'decline'});}}}><button type="button" className="primary" disabled={receipt?.status!=='offered'} onClick={()=>dispatch({type:'accept'})}>Enter · Accept</button><button type="button" disabled={receipt?.status!=='offered'} onClick={()=>dispatch({type:'decline'})}>Esc · Decline</button></div>
    <label htmlFor="practice-annotation">Local annotation (fictional only, 240 characters)</label><textarea id="practice-annotation" rows={3} maxLength={240} disabled={receipt?.status!=='accepted'} value={state.annotation} onChange={e=>dispatch({type:'annotate',value:e.target.value})}/>
    <button type="button" disabled={receipt?.status!=='accepted'} onClick={()=>dispatch({type:'draft'})}>Prepare draft receipt</button>
   </article>
  </div>
  <section className="practice-review onboarding" aria-labelledby="practice-review-title"><h2 id="practice-review-title" tabIndex={-1}>Tablet / browser review</h2>{receipt?<><p><strong>{receipt.id}</strong> · {receipt.status}</p>{receipt.status==='draft'&&<><p>{receipt.payload.title} — {receipt.payload.detail}</p><p><strong>Annotation:</strong> {state.annotation||'None'}</p><p>Draft is visible only in this session; no external record or real transfer.</p></>}</>:<p>Once a fictional offer is approved, watch its receipt progress here. No account or permission request.</p>}<p>Try offline → approve → reconnect → retry; the receipt ID remains the same. Retry again to see duplicate rejection. Decline another offer; clear the exercise to forget it.</p><p><a href="https://github.com/ibloud/pixie-creator-os/pull/79">Read the proposed handoff design</a> · <a href="https://github.com/Loptr-Lab/training/pull/124">Review the hardware design lesson</a>. Player-owned contemporary device concepts, separate from GerryLand’s rental fleet. Native firmware, device-to-device transport and physical accessibility remain unverified.</p>
  <div className="practice-creator-handoff"><p className="eyebrow">02 · CONTINUE THE REAL WORK</p><h3>How PIXIE works with Creator OS</h3>
  <p>PIXIE keeps project purpose, evidence and next actions; Creator OS is the separate creative workspace for preparing music, media and promotions. The virtual receipt here teaches review and consent; it does not become a real project record.</p>
  <ol><li>Open My projects and sign in with your Atmosphere identity to select or create your private project.</li><li>In Creative workspace, choose <strong>Open selected project in Creator OS</strong> and review the confirmation. Only the selected project context, last saved Creator draft and separately reviewed source context are offered; other projects, notes and credentials stay here.</li><li>Work in Creator OS, explicitly return a draft for review, then choose whether to save the returned draft to the original private project. Publication is always a separate decision.</li></ol>
  <p className="note">This is the intended and locally tested handoff on this review source. The live Creator OS and Railway release must support compatible versions; hardware pairing and native transfer are not established.</p>
  <div className="practice-route-actions"><button type="button" className="primary" onClick={onOpenWorkspace}>Open My projects →</button><a href="https://ibloud.github.io/pixie-creator-os/">Explore Creator OS independently ↗</a></div>
  </div></section>
 </section>;
}
