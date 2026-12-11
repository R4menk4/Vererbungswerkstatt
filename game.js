const animals=[["fuchs","Fuchs im Schnee","Beim Laufen im Schnee bekommen die Füchse kalte Pfoten. Weil sie ihre Pfoten warm halten müssen, wächst ihnen im Laufe ihres Lebens dichteres Fell an den Pfoten. Ihre Jungen kommen schon mit diesem dichteren Fell zur Welt, obwohl sie selbst noch nie im Schnee waren.","Schon vor dem ersten Winter haben manche Füchse dichteres Fell an den Pfoten als andere. Dieser Unterschied ist erblich. Die Füchse mit dichterem Fell kommen besser durch den Winter und bekommen im Schnitt mehr Junge. Über Generationen steigt der Anteil der Füchse mit dicht behaarten Pfoten.","War das dichte Fell schon vor dem Winter vorhanden oder soll es erst durch die kalten Pfoten gewachsen und dann vererbt worden sein?"],["frosch","Frosch im Seerosenteich","Weil die Frösche täglich über breite Lücken springen müssen, werden ihre Hinterbeine im Laufe ihres Lebens länger. Ihre Jungen haben diese längeren Beine schon, bevor sie selbst weite Sprünge machen.","Manche Frösche haben schon vor dem ersten weiten Sprung längere Hinterbeine als andere. Der Unterschied ist zum Teil erblich. Diese Frösche erreichen öfter die Futterinseln und haben im Schnitt mehr Junge. Über Generationen werden lange Hinterbeine in der Gruppe häufiger.","Werden die Beine desselben Frosches durch Springen länger oder haben die Frösche, die schon längere Beine haben, häufiger Nachwuchs?"],["papagei","Papagei auf der Nussinsel","Weil die Papageien jeden Tag harte Nüsse knacken müssen, wird ihr Schnabel im Laufe ihres Lebens kräftiger. Ihre Jungen erben den durchs Knacken kräftiger gewordenen Schnabel.","Schon vor dem ersten Nüsseknacken haben manche Papageien kräftigere Schnäbel als andere. Das ist zum Teil erblich. Sie bekommen mehr harte Nüsse auf und haben im Schnitt mehr Junge. Über Generationen werden kräftige Schnäbel in der Gruppe häufiger.","Wird der Schnabel durch seinen Gebrauch kräftiger oder wird ein von Anfang an kräftigerer Schnabel häufiger vererbt?"],["krabbe","Krabbe in der Felsbucht","Bei jeder Flut quetschen sich die Krabben zum Schutz in schmale Spalten. Dadurch wird ihr Körper im Laufe ihres Lebens flacher. Die Jungen erben die flachere Form, obwohl sie noch nie in einer Spalte waren.","Schon bevor sie in die Spalten kriechen, sind manche Krabben flacher als andere. Die Körperform ist zum Teil erblich. Flachere Krabben finden öfter Schutz und haben im Schnitt mehr Nachwuchs. Über Generationen wird die flachere Körperform in der Gruppe häufiger.","Wird der einzelne Körper durch das Hineinquetschen flacher oder kommen schon flachere Krabben häufiger zur Fortpflanzung?"],["eidechse","Eidechse auf dunklen Lavafelsen","Auf dunklen Felsen werden helle Eidechsen leicht von Vögeln entdeckt. Weil sie sich dort verstecken müssen, wird ihre Haut im Laufe ihres Lebens dunkler. Die Jungen erben die so erworbene dunklere Färbung.","Bevor die Eidechsen auf den dunklen Felsen leben, sind manche schon dunkler als andere. Die Färbung ist zum Teil erblich. Vögel entdecken die dunkleren Tiere dort seltener; diese haben im Schnitt mehr Junge. Über Generationen wird eine dunkle Färbung in der Gruppe häufiger.","Wird eine einzelne Eidechse dunkler, um sich zu verstecken, oder bekommen die schon dunkleren Tiere im Schnitt mehr Nachwuchs?"],["kaefer","Rüsselkäfer am Blütenturm","Das Futter liegt tief in langen Blüten. Weil die Käfer sich beim Fressen immer wieder weit hineinstrecken müssen, wird ihr Rüssel im Laufe ihres Lebens länger. Ihre Jungen erben den so verlängerten Rüssel.","Schon vor dem ersten Besuch der langen Blüten haben manche Käfer längere Rüssel als andere. Das ist zum Teil erblich. Diese Käfer kommen öfter ans Futter und haben im Schnitt mehr Nachwuchs. Über Generationen werden längere Rüssel in der Gruppe häufiger.","Verlängert sich der Rüssel beim Fressen oder wird die schon vorhandene längere Rüsselform in der Gruppe häufiger?"]];
const root=document.querySelector('#app');
const chapter=document.querySelector('#chapter');
const names=['Lamarck','Darwin'];
const animalShort=['Fuchs','Frosch','Papagei','Krabbe','Eidechse','Rüsselkäfer'];
function shuffled(source){const a=[...source];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function initial(){return {phase:'sort',index:0,round:0,detail:0,deck:shuffled(animals.flatMap((_,i)=>[[i,0],[i,1]])),order:shuffled(animals.map((_,i)=>i)),sides:shuffled([0,0,0,1,1,1]),marks:[],votes:Array(6).fill(null)}}
let st=initial();
function imageOf(row){return {}[row[0]]||row[0]+'.webp'}
function progress(i,total){
 return '<div class="progress" aria-hidden="true">'+Array.from({length:total},(_,n)=>'<span class="'+(n<i?'done':n===i?'now':'')+'"></span>').join('')+'</div>';
}
function setView(section,html){chapter.textContent=section;root.innerHTML=html}
function focusTo(id){document.getElementById(id)?.focus({preventScroll:true})}
function resetScroll(){window.scrollTo(0,0)}
function sortView(){
 const [a,k]=st.deck[st.index], row=animals[a], marked=st.marks[st.index];
 setView('Station 1 von 2',`<section class="intro"><p class="eyebrow">Karte ${st.index+1} von ${st.deck.length}</p><h1 id="game-title" tabindex="-1">Wer würde das so erklären?</h1>${progress(st.index,st.deck.length)}</section>
 <article class="paper single"><img src="${imageOf(row)}" alt=""><div class="copy"><span class="cardmark">Tiergeschichte</span><h2>${row[1]}</h2><p>${row[k+2]}</p></div></article>
 ${!marked?`<div class="choices"><button data-act="sort0">So erklärt es Lamarck</button><button data-act="sort1">So erklärt es Darwin</button></div>`:
 `<div class="feedback ${marked.chosen===k?'':'review'}" role="status"><strong>${marked.chosen===k?'Passt!':'Noch nicht ganz.'}</strong> ${k===0?'Nach Lamarck verändert sich das einzelne Tier im Laufe seines Lebens. Die so erworbene Veränderung soll es vererben.':'Bei der natürlichen Selektion nach Darwin gibt es bereits erbliche Unterschiede. Weil manche Tiere mehr Nachwuchs haben, wird ihr Merkmal in der Gruppe häufiger.'}</div><div class="controls"><button class="primary" id="sort-next" data-act="nextSort">${st.index===st.deck.length-1?'Weiter zu Station 2':'Nächste Tierkarte'}</button></div>`}`);
}
function pairCard(row,k,label,vote,reveal){
 const p=`<span class="cardmark">${label}</span><p>${row[k+2]}</p>`;
 if(reveal)return `<article class="choicecard ${vote===k?'active':''}">${p}${vote===k?'<span class="choose">Deine Wahl</span>':''}</article>`;
 return `<button class="choicecard ${vote===k?'active':''}" data-act="vote${k}" aria-pressed="${vote===k}">${p}<span class="choose">${vote===k?'Ausgewählt':'Diese Erklärung wählen'}</span></button>`;
}
function voteView(){
 const a=st.order[st.round], row=animals[a], side=st.sides[st.round], vote=st.votes[a];
 setView('Station 2 von 2',`<section class="intro"><p class="eyebrow">Kartenpaar ${st.round+1} von ${animals.length}</p><h1 id="game-title" tabindex="-1">Welche Erklärung findest du wahrscheinlicher?</h1>${progress(st.round,animals.length)}</section>
 <div class="pairbox"><div class="animal-header"><img class="animal-portrait" src="${imageOf(row)}" alt=""><h2>${row[1]}</h2></div>
 <div class="gridpair">${pairCard(row,side,'Erklärung A',vote,false)}${pairCard(row,1-side,'Erklärung B',vote,false)}</div></div>
 <div class="controls">${st.round>0?'<button class="quiet" data-act="priorVote">Vorheriges Paar</button>':''}<button id="vote-next" class="primary" data-act="nextVote" ${vote===null?'disabled':''}>${st.round===animals.length-1?'Auswertung ansehen':'Nächstes Paar'}</button></div>`);
}
function resultView(){
 const d=st.votes.filter(v=>v===1).length,l=st.votes.filter(v=>v===0).length, correct=st.marks.filter(m=>m.chosen===m.answer).length;
 const row=animals[st.detail], vote=st.votes[st.detail];
 setView('Auswertung',`<p class="eyebrow">Dein Feldbuch</p><h1 id="game-title" tabindex="-1">Dein Vergleich</h1>
 <div class="statgrid"><article class="paper stat"><small>1 · Zuordnung</small><strong>${correct} von ${st.deck.length} richtig</strong><p>So oft hast du erkannt, welcher Forscher zu einer Karte passt.</p></article>
 <article class="paper stat"><small>2 · Deine Wahl</small><strong>${d} × Darwin · ${l} × Lamarck</strong><p>So hast du die ${animals.length} Tierpaare eingeschätzt. Das ist keine Punktzahl.</p></article></div>
 <section class="detail"><h2>Schau noch mal hin</h2><div class="tabs" aria-label="Tier auswählen">${animalShort.map((x,i)=>`<button data-act="detail${i}" aria-pressed="${i===st.detail}">${x}</button>`).join('')}</div>
 <div class="animal-header"><img class="animal-portrait" src="${imageOf(row)}" alt=""><h3>${row[1]}</h3></div>
 <div class="gridpair">${pairCard(row,0,'Lamarcks Erklärung',vote,true)}${pairCard(row,1,'Natürliche Selektion nach Darwin',vote,true)}</div>
 <p class="feedback">${row[4]}</p><p class="note">Welche Erklärung man überzeugender findet, ist noch kein Beweis. Forschende prüfen Erklärungen mit Beobachtungen und Untersuchungen.</p></section>
 <div class="controls"><button class="quiet" data-act="revise">Wahl ändern</button><button class="primary" data-act="reset">Neu spielen</button></div>`);
}
function display(){if(st.phase==='sort')sortView();else if(st.phase==='vote')voteView();else resultView()}
function act(action){
 if(action.startsWith('sort')&&st.phase==='sort'&&!st.marks[st.index]){
  st.marks[st.index]={chosen:Number(action.slice(-1)),answer:st.deck[st.index][1]};display();focusTo('sort-next');return;
 }
 if(action==='nextSort'&&st.phase==='sort'&&st.marks[st.index]){
  if(st.index===st.deck.length-1){st.phase='vote';st.round=0}
  else st.index++;
 }else if(/^vote[01]$/.test(action)&&st.phase==='vote'){
  st.votes[st.order[st.round]]=Number(action.slice(-1));display();document.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true});return;
 }else if(action==='nextVote'&&st.phase==='vote'&&st.votes[st.order[st.round]]!==null){
  if(st.round<animals.length-1)st.round++;
  else if(st.votes.every(v=>v!==null))st.phase='result';
 }else if(action==='priorVote'&&st.phase==='vote'&&st.round>0)st.round--;
 else if(/^detail\d$/.test(action)&&st.phase==='result'){
  st.detail=Number(action.slice(-1));display();document.querySelector('[data-act="'+action+'"]')?.focus({preventScroll:true});return;
 }else if(action==='revise'&&st.phase==='result'){st.phase='vote';st.round=st.order.indexOf(st.detail)}
 else if(action==='reset'&&st.phase==='result')st=initial();
 else return;
 display();resetScroll();focusTo('game-title');
}
root.addEventListener('click',event=>{const el=event.target.closest('button[data-act]');if(el&&!el.disabled)act(el.dataset.act)});
display();
