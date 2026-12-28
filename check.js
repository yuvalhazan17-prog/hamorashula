/* Checks one newspaper issue. Used by the page before it shows an issue, and by the editor agent (node check.js file.json). */
(function(g){
const S=(v,a,b)=>typeof v=='string'&&v.trim().length>=a&&v.length<=b&&!/[<>]|undefined|\[object/.test(v),L=(v,n,a,b)=>Array.isArray(v)&&v.length==n&&v.every(x=>S(x,a,b)),src=v=>v===''||S(v,3,160);
function checkIssue(d){const e=[],t=(k,c)=>{if(!c)e.push(k)};if(!d||typeof d!='object')return['not an object'];
const c=d.cover||{},m=d.money||{},w=d.world||{},k=d.know||{},s=d.story||{},j=d.work||{},n=d.en||{},p=d.puzzle||{};
t('date',/^\d{4}-\d\d-\d\d$/.test(d.date));
/* new layout: d.pages picks three of the five topics, plus d.more (second half of the cover), d.brief and d.lie */
const N5=['money','world','know','story','work'],NEW=!!(d.pages||d.more||d.brief||d.lie),has=x=>!NEW||(Array.isArray(d.pages)&&d.pages.includes(x))||d[x]!=null;
if(NEW){const o=d.more||{},l=d.lie||{},g=d.pages;t('pages: 3 different topics out of money, world, know, story, work',Array.isArray(g)&&g.length==3&&new Set(g).size==3&&g.every(x=>N5.includes(x)));
t('more.title 8-50',S(o.title,8,50));t('more.paras 2x100-520',L(o.paras,2,100,520));t('more: needs steps (3-5 short instructions for an experiment, 8-120 chars) or bars (2-5 rows of [label, number, text shown])',(o.steps!=null&&Array.isArray(o.steps)&&o.steps.length>2&&o.steps.length<6&&o.steps.every(x=>S(x,8,120)))||(o.steps==null&&o.bars!=null));
if(o.bars!=null)t('more.bars',Array.isArray(o.bars)&&o.bars.length>1&&o.bars.length<6&&o.bars.every(x=>Array.isArray(x)&&S(x[0],2,40)&&x[1]>=0&&isFinite(x[1])&&S(x[2],1,20)));if(o.art!=null)t('more.art: only "blindspot" exists',o.art=='blindspot');
t('brief: 5 items of [topic 2-14 chars, text 30-190 chars]',Array.isArray(d.brief)&&d.brief.length==5&&d.brief.every(x=>Array.isArray(x)&&x.length==2&&S(x[0],2,14)&&S(x[1],30,190)));
t('lie.h: 4 items of [headline 15-90 chars, 1 for true or 0 for invented, explanation 40-260 chars], exactly one invented',Array.isArray(l.h)&&l.h.length==4&&l.h.every(x=>Array.isArray(x)&&S(x[0],15,90)&&(x[1]===0||x[1]===1)&&S(x[2],40,260))&&l.h.filter(x=>x[1]===0).length==1);t('lie.src',S(l.src,3,160))}
t('cover.title 8-60',S(c.title,8,60));t('cover.sub 10-140',S(c.sub,10,140));t('cover.paras 3x40-480',L(c.paras,3,40,480));t('cover.line 10-130',S(c.line,10,130));t('cover.src',S(c.src,3,160));t('cover.big 1-9',S(c.big,1,9));t('cover.bigLabel 4-45',S(c.bigLabel,4,45));
if(has('money')){t('money.term 2-24',S(m.term,2,24));t('money.sub',S(m.sub,10,140));t('money.paras 2x120-620',L(m.paras,2,120,620));t('money.paras: needs one concrete everyday example with numbers in shekels, so a reader who never heard the term understands it',Array.isArray(m.paras)&&/\d[\d,.]*\s*(שקל|שקלים|₪|ש״ח)/.test(m.paras.join(' ')));t('money.quote',S(m.quote,10,120));t('money.src',src(m.src));}
if(has('world')){t('world.title 8-60',S(w.title,8,60));t('world.sub',S(w.sub,10,150));t('world.paras 2x120-560',L(w.paras,2,120,560));t('world.line',S(w.line,10,130));t('world.src',S(w.src,3,160));}
if(has('know')){t('know.q 8-60',S(k.q,8,60));t('know.a: 300-900 chars, two paragraphs separated by \\n (the answer, then a surprising expansion)',S(k.a,300,900)&&k.a.split('\n').length==2);t('know.src',S(k.src,3,160));}
if(has('story')){t('story.title 8-60',S(s.title,8,60));t('story.sub',S(s.sub,10,150));t('story.paras 3x120-560: tell it from the beginning, to a reader who knows none of the names or background',L(s.paras,3,120,560));t('story.line',S(s.line,10,130));t('story.src',S(s.src,3,160));}
if(has('work')){t('work.term 2-24',S(j.term,2,24));t('work.sub',S(j.sub,10,140));t('work.paras 2x120-560',L(j.paras,2,120,560));t('work.insight',S(j.insight,15,190));t('work.office',Array.isArray(j.office)&&S(j.office[0],2,24)&&S(j.office[1],8,120));t('work.src',src(j.src));}
t('en.word',/^[A-Za-z' -]{3,16}$/.test(n.word||''));t('en.say',S(n.say,2,24));t('en.he',S(n.he,2,50));t('en.ex',S(n.ex,10,90)&&!/[\u05d0-\u05ea]/.test(n.ex));t('en.exHe',S(n.exHe,5,100));t('en.origin',S(n.origin,15,170));
t('did 15-150',S(d.did,15,150));t('joke',Array.isArray(d.joke)&&S(d.joke[0],6,80)&&S(d.joke[1],2,80));
t('line, insight, bigLabel: no digits (the handwriting font draws them badly), write numbers in words; one plain sentence that states the main point',[c.line,c.bigLabel,w.line,s.line,j.insight].every(x=>!/[0-9]/.test(x||'')));t('puzzle.theme',S(p.theme,2,24));t('puzzle.words: 7 different, 3-7 Hebrew letters',Array.isArray(p.words)&&p.words.length==7&&new Set(p.words).size==7&&p.words.every(x=>/^[\u05d0-\u05ea]{3,7}$/.test(x)));
const u=d.duel;if(u!=null)t('duel: 5 questions, each [question 15-95 chars, [3 answers of 2-48 chars], index of the right answer 0-2, explanation 15-130 chars]',Array.isArray(u)&&u.length==5&&u.every(q=>Array.isArray(q)&&q.length==4&&S(q[0],15,95)&&L(q[1],3,2,48)&&new Set(q[1]).size==3&&[0,1,2].includes(q[2])&&S(q[3],15,130))&&new Set(u.map(q=>q[2])).size>1);
return e}
function checkFresh(d){const e=[],t=(k,c)=>{if(!c)e.push(k)};if(!d||typeof d!='object')return['not an object'];const r=d.rates,w=d.weather;t('date',/^\d{4}-\d\d-\d\d$/.test(d.date));
if(r!=null)t('rates',r.usd>2&&r.usd<6&&r.eur>2&&r.eur<7&&r.boi>=0&&r.boi<15&&/^\d{4}-\d\d-\d\d$/.test(r.asof));
if(r!=null){const n=(Date.parse(d.date)-Date.parse(r.asof))/864e5;t('rates.asof: must be 1-6 days before the issue date',n>=1&&n<=6)}
if(w!=null)t('weather',Array.isArray(w)&&w.length>0&&w.length<5&&w.every(x=>S(x.city,2,14)&&x.min>-15&&x.max<52&&x.min<=x.max&&S(x.sky,2,20)));
if(d.today!=null)t('today 8-140',S(d.today,8,140));t('nothing in it',r||w||d.today);return e}
g.checkIssue=checkIssue;g.checkFresh=checkFresh;
if(typeof module!='undefined'&&typeof require!='undefined'&&require.main===module){const fs=require('fs'),P=require('path'),f=process.argv[2],d=JSON.parse(fs.readFileSync(f,'utf8')),I=!!(d.cover||d.puzzle),e=I?checkIssue(d):checkFresh(d),W=[];
const BADHE=[['שירתם','שירתתם'],['כרתם','כרתתם'],['שבתם','שבתתם'],['צוותם','צוותתם'],['אימתם','אימתתם'],['פיתם','פיתיתם']];if(I)for(const[b,g]of BADHE)if(new RegExp('(^|[^א-ת])[והשכ]?'+b+'($|[^א-ת])').test(JSON.stringify(d)))e.push('spelling: '+b+' should be '+g+'. Check every other verb the same way');
if(I&&d.date>='2026-12-29'&&!d.pages)e.push('old layout. This issue needs pages, more, brief and lie. See issues/2026-12-29.json and the guide');
if(I&&!d.duel)e.push('duel is missing. Add "duel" to the issue JSON: 5 multiple-choice questions for the duel game on its own page, whose answers all appear in THIS issue (cover, the three topic pages, brief; at most one from the story). Format: [["question",["answer","answer","answer"],index of the right answer 0-2,"one or two short sentences that explain"], ...]. Useful for life, clear in one reading, exactly one right answer, believable wrong answers, no trick wording, right answer not always in the same place or always the longest. Copy the style of issues/2026-12-24.json. Reviewers must check the questions too');
if(!I&&d.rates){const D=P.dirname(f),o=fs.readdirSync(D).filter(x=>/^\d{4}-\d\d-\d\d\.json$/.test(x)&&x.slice(0,10)<d.date).sort().pop(),q=o&&JSON.parse(fs.readFileSync(P.join(D,o),'utf8')).rates;
if(q){for(const k of['usd','eur'])if(Math.abs(d.rates[k]/q[k]-1)>.03)W.push(k+' moved more than 3% since '+o+' ('+q[k]+' to '+d.rates[k]+')');if(d.rates.boi!=q.boi)W.push('interest changed since '+o+' ('+q.boi+' to '+d.rates.boi+')')}
const y=new Date(Date.parse(d.date)-864e5);while([0,6].includes(y.getUTCDay()))y.setUTCDate(y.getUTCDate()-1);if(d.rates.asof<y.toISOString().slice(0,10))W.push('rates are older than the last business day '+y.toISOString().slice(0,10)+' ('+d.rates.asof+')')}
if(W.length)console.log('VERIFY with a second source before publishing: '+W.join(' | '));
console.log(e.length?'BAD: '+e.join(' | '):'OK');process.exit(e.length?1:0)}
})(typeof window!='undefined'?window:globalThis);
