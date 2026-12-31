// Synthetic in-memory teaching exercise. No device, transport, account or storage API.
export const practiceCards = Object.freeze([
 Object.freeze({title:'Workshop invitation',detail:'A fictional maker workshop · open invitation, no personal details'}),
 Object.freeze({title:'Source-card reference',detail:'A fictional design study · a public-title reference only'}),
 Object.freeze({title:'Playtest invitation',detail:'A fictional browser playtest · no attendance or identity data'})
]);
/** @typedef {{id:string,payload:{title:string,detail:string},status:'pending'|'offered'|'accepted'|'declined'|'draft'}} Receipt */
/** @typedef {{index:number,preview:boolean,online:boolean,sequence:number,receipt:Receipt|null,annotation:string,notice:string}} PracticeState */
/** @typedef {{type:string,delta?:number,value?:string}} PracticeAction */
/** @returns {PracticeState} */
export const initialPractice = () => ({index:0,preview:false,online:true,sequence:1,receipt:null,annotation:'',notice:'Choose a fictional practice card and review it.'});
/** @param {PracticeState} state @param {PracticeAction} action @returns {PracticeState} */
export function stepPractice(state, action) {
 /** @param {Partial<PracticeState>} patch */
 const update = patch => ({...state,...patch});
 switch(action.type) {
 case 'turn': return state.receipt ? state : update({index:(state.index+(action.delta??0)+practiceCards.length)%practiceCards.length,preview:false,notice:'Selection changed. Use your device’s review control.'});
 case 'review': return state.receipt ? state : update({preview:true,notice:'Review the exact fictional title and detail before sharing.'});
 case 'back': return state.receipt ? state : update({preview:false,notice:'Review closed. Nothing was shared.'});
 case 'share': {
   if(state.receipt || !state.preview)return update({notice:'Review first, or clear the current receipt. Nothing new shared.'});
   const payload={...practiceCards[state.index]};
   return update({receipt:{id:'PRACTICE-'+String(state.sequence).padStart(3,'0'),payload,status:state.online?'offered':'pending'},notice:state.online?'Offer ready for Curator review. Nothing accepted yet.':'Offline: offer held in this browser exercise. Reconnect and retry.'});
 }
 case 'connection': return update({online:!state.online,notice:state.online?'Simulated connection paused.':'Simulated connection restored. Retry any pending offer explicitly.'});
 case 'retry': {
   if(!state.receipt)return update({notice:'No offer to retry.'});
   if(state.receipt.status!=='pending')return update({notice:'Duplicate blocked. Original receipt unchanged.'});
   if(!state.online)return update({notice:'Still offline. Pending receipt retained.'});
   return update({receipt:{...state.receipt,status:'offered'},notice:'Same receipt delivered for review.'});
 }
 case 'accept': case 'decline': {
   if(state.receipt?.status!=='offered')return state;
   return update({receipt:{...state.receipt,status:action.type==='accept'?'accepted':'declined'},notice:action.type==='accept'?'Accepted locally. Prepare a short fictional annotation.':'Declined. No annotation or draft created.'});
 }
 case 'annotate': return state.receipt?.status==='accepted'?update({annotation:String(action.value).slice(0,240)}):state;
 case 'draft': return state.receipt?.status==='accepted'?update({receipt:{...state.receipt,status:'draft'},notice:'Local draft prepared. Nothing was saved, exported, or sent.'}):state;
 case 'clear': return {...initialPractice(),sequence:state.sequence+1,online:state.online,notice:'Exercise cleared. Start a new fictional receipt.'};
 default:return state;
 }
}
