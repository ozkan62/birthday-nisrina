(function(root){
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const Engine={
  needsGame:(from,to,giftPhase)=>!giftPhase&&from>0&&from!==to,
  settings:(round=1,misses=0)=>{const level=clamp(round,1,5),assist=clamp(misses-1,0,4);return {level,drawMs:900+level*60,speed:850/(1+(level-1)*.22),zone:Math.min(.19,.17-(level-1)*.018+assist*.015),radius:.25+(level-1)*.02,stickers:Math.min(4,level),assist}},
  aim:(time,charge,reduced=false,round=1,misses=0)=>{if(reduced)return {x:0,y:0};const c=Engine.settings(round,misses),swell=.3+.7*(.5+.5*Math.sin(time/1300)),r=c.radius*(1-.5*charge)*swell,theta=time/c.speed;return {x:Math.cos(theta)*r,y:Math.sin(theta)*r*.82}},
  shot:(time,heldMs,reduced=false,round=1,misses=0)=>{const cfg=Engine.settings(round,misses),charge=clamp(heldMs/cfg.drawMs,0,1),p=Engine.aim(time,charge,reduced,round,misses),y=p.y+(1-charge)*.11;return {x:p.x,y,charge,hit:charge>=.5&&Math.hypot(p.x,y)<=cfg.zone}},
  normalizeGift:s=>{const a=s&&typeof s==='object'?s:{};const valid=x=>x==='gift'||x==='trip';const choice=valid(a.choice)?a.choice:null;return {version:1,previews:choice?['gift','trip']:[...new Set(Array.isArray(a.previews)?a.previews.filter(valid):[])],choice,decidedAt:choice&&typeof a.decidedAt==='string'?a.decidedAt:null}},
  preview:(state,key)=>{const s=Engine.normalizeGift(state);if(s.choice||!['gift','trip'].includes(key)||s.previews.includes(key))return s;return {...s,previews:[...s.previews,key]}},
  choose:(state,key,now)=>{const s=Engine.normalizeGift(state);if(s.choice||s.previews.length!==2||!['gift','trip'].includes(key))return s;return {...s,choice:key,decidedAt:now}}
 };if(typeof module==='object'&&module.exports)module.exports=Engine;else root.BirthdayEngine=Engine;
})(typeof window==='object'?window:globalThis);
