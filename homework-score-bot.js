/* KID6 — TWO SCORE BOTS
   MC Bot: reads native Stars or the lesson's explicit MC result (e.g. You got 2 / 6 correct).
   Speaking Bot: reads the score published by speaking-recognition.js.
   Total is emitted via homeworkscorechange for tracker.js.
*/
(function(){
'use strict';
if(window.__homeworkScoreBotLoaded)return;window.__homeworkScoreBotLoaded=true;
const css=document.createElement('style');css.textContent=`#hwScoreBot{position:fixed;right:14px;bottom:14px;z-index:2147483000;width:min(320px,calc(100vw - 28px));background:#17366d;color:#fff;border-radius:16px;padding:13px 15px;box-shadow:0 7px 24px #0004;font:13px/1.4 Arial,sans-serif}#hwScoreBot .line{display:flex;justify-content:space-between;gap:8px;align-items:center;margin:3px 0}#hwScoreBot .name{font-weight:900}#hwScoreBot .points{font-size:21px;font-weight:1000;color:#ffe36b;white-space:nowrap}#hwScoreBot .sub{font-size:11px;color:#dbeafe;margin-top:3px}#hwScoreBot .total{border-top:1px solid #6b83a8;margin-top:8px;padding-top:7px}#hwScoreBot .meter{height:7px;background:#45608e;border-radius:20px;overflow:hidden;margin-top:8px}#hwScoreBot .fill{height:100%;background:#36c7a1;width:0}`;document.head.appendChild(css);
const panel=document.createElement('aside');panel.id='hwScoreBot';panel.innerHTML=`<div class="line"><b class="name">⭐ Multiple Choice Bot</b><span id="hwMc" class="points">0 / 0</span></div><div class="sub" id="hwMcSub">Stars: 0 · Questions: 0</div><div class="line" style="margin-top:8px"><b class="name">🎤 Speaking Bot</b><span id="hwSp" class="points">0 / 0</span></div><div class="sub" id="hwSpSub">Đúng: 0 · Sai: 0</div><div class="total"><div class="line"><b>🤖 TOTAL HOMEWORK SCORE</b><span id="hwTotal" class="points">0 / 0</span></div><div class="meter"><div id="hwFill" class="fill"></div></div><div class="sub" id="hwStatus">Trắc nghiệm + Speaking</div></div>`;document.body.appendChild(panel);
const $=id=>document.getElementById(id);
function txt(el){return (el?.innerText||el?.textContent||'').replace(/\s+/g,' ').trim();}
function readRatio(s){let m=String(s||'').match(/(?:You\s+got\s+)?(\d+)\s*(?:\/|out\s+of)\s*(\d+)\s*(?:correct|questions?|blanks?|words?)?/i);return m?{correct:+m[1],total:+m[2]}:null;}
function explicitResult(){
 const sels=['#result','[id*="result" i]','.result','.feedback','[class*="result" i]','[class*="feedback" i]','#score','[id*="score" i]','.score','[class*="score" i]'];
 const els=[...new Set(sels.flatMap(s=>[...document.querySelectorAll(s)]))].filter(e=>!e.closest('#hwScoreBot'));
 for(let i=els.length-1;i>=0;i--){const r=readRatio(txt(els[i]));if(r&&r.total>0)return r;}
 // Fallback: different KID6 worksheets publish scores in differently named elements.
 // Accept a ratio only when its surrounding text clearly identifies it as a result.
 const all=[...document.querySelectorAll('p,div,span,strong,h2,h3,h4,output')].filter(e=>!e.closest('#hwScoreBot'));
 for(let i=all.length-1;i>=0;i--){
   const t=txt(all[i]);
   if(!t || t.length>180) continue;
   if(/(?:score|you\s+got|correct|stars?|đúng|kết\s+quả)/i.test(t)){
     const r=readRatio(t);if(r&&r.total>0)return r;
   }
 }
 return null;
}
function nativeStars(){
 const direct=[...document.querySelectorAll('#stars,[id="star"],[class~="stars"],[id*="star" i],[class*="star" i]')].filter(e=>!e.closest('#hwScoreBot'));
 for(const el of direct){const t=txt(el);let m=t.match(/(\d+)\s*stars?\b/i)||t.match(/(?:⭐|★)\s*(\d+)/);if(m)return +m[1];}
 const els=[...document.querySelectorAll('#score,#scoreText,#finalScore,#wordsScore,#lookScore,#listenScore,#pictureScore,#vocabScore,#grammarScore,[id*="score" i]')].filter(e=>!e.closest('#hwScoreBot'));
 for(const el of els){const t=txt(el);let m=t.match(/(\d+)\s*stars?\b/i);if(m)return +m[1];}
 return null;
}
function countQuestionGroups(){
 const selectors=['.choices','.options','.answers','.question-options','.answer-options','[role="radiogroup"]'];
 const groups=new Set();
 selectors.forEach(sel=>document.querySelectorAll(sel).forEach(el=>{if(el.closest('#hwScoreBot'))return;const n=el.querySelectorAll('button,[role="radio"],input[type="radio"],.choice,.option').length;if(n>=2)groups.add(el);}));
 if(groups.size)return groups.size;
 const cards=[...document.querySelectorAll('.question,.quiz-question,.mc-question,.task,.question-card,.quiz-card')].filter(el=>!el.closest('#hwScoreBot'));
 const count=cards.filter(el=>el.querySelectorAll('button.choice,button.option,.choice,.option,input[type="radio"],[role="radio"]').length>=2).length;
 return count;
}
function speaking(){return window.__KID_SPEAKING_SCORE__||{correct:0,wrong:0,evaluated:0};}
let last='';
function update(){
 const result=explicitResult();
 const stars=nativeStars();
 const questionCount=countQuestionGroups();
 let mcCorrect=0,mcTotal=0,source='';
 if(result){mcCorrect=Math.min(result.correct,result.total);mcTotal=result.total;source='Đọc kết quả của đề';}
 else if(stars!==null){mcCorrect=stars;mcTotal=questionCount||stars;source='Stars của đề';}
 else {mcTotal=questionCount;mcCorrect=0;source='Chờ đề chấm trắc nghiệm';}
 const sp=speaking(),sc=Math.max(0,Number(sp.correct)||0),sw=Math.max(0,Number(sp.wrong)||0),se=Math.max(Number(sp.evaluated)||0,sc+sw);
 const score=mcCorrect+sc,total=mcTotal+se,wrong=Math.max(0,mcTotal-mcCorrect)+sw;
 $('hwMc').textContent=`${mcCorrect} / ${mcTotal}`;$('hwMcSub').textContent=`${source} · Stars/đúng: ${mcCorrect} · Số câu: ${mcTotal}`;
 $('hwSp').textContent=`${sc} / ${se}`;$('hwSpSub').textContent=`Đúng: ${sc} · Sai: ${sw}`;
 $('hwTotal').textContent=`${score} / ${total}`;$('hwFill').style.width=total?`${Math.min(100,score/total*100)}%`:'0%';
 $('hwStatus').textContent=`Trắc nghiệm: ${mcCorrect}/${mcTotal} · Speaking: ${sc}/${se}`;
 const data={score,total,correct:score,wrong,mcCorrect,mcWrong:Math.max(0,mcTotal-mcCorrect),mcTotal,speakingCorrect:sc,speakingWrong:sw,speakingTotal:se,updatedAt:new Date().toISOString()};
 const sig=JSON.stringify(data);if(sig!==last){last=sig;window.HOMEWORK_SCORE_BOT_RESULT=data;document.dispatchEvent(new CustomEvent('homeworkscorechange',{detail:data}));}
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();});}
new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','style','aria-checked','disabled']});
document.addEventListener('click',()=>setTimeout(schedule,120),true);document.addEventListener('kidspeakingchange',schedule);document.addEventListener('homeworkscorechange',schedule);schedule();
})();
