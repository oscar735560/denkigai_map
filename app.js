
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const {text: tr, term, itemNote} = I18n
const paths={
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c6 5 6 15 0 20C6 17 6 7 12 2Z',
down:'M6 9l6 6 6-6',
qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 14h3v3h-3zM20 14h1M20 17v4h-3M13 20v1',

map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17m6-14v17',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
heart:'M12 21S2 15 2 8.5a5.4 5.4 0 0 1 10-3 5.4 5.4 0 0 1 10 3C22 15 12 21 12 21Z',
bag:'M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.2',
pin:'M12 22S4 15 4 10a8 8 0 1 1 16 0c0 5-8 12-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
ext:'M14 3h7v7M21 3 10 14M10 5H4v15h15v-6',
layers:'m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
minus:'M5 12h14',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M5 19 19 5',
x:'M3 3h5l13 18h-5zM20 3l-6.8 7.8M3 21l7.5-8.5',
edit:'M4 16 17 3l4 4-13 13-5 1zM14 6l4 4',gift:'M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8c-12 0-6-12 0 0 6-12 12 0 0 0',
circle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
check:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7',
file:'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5',
copy:'M8 8h13v13H8zM15 5V3H3v12h2'}
function icon(n){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
$$('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
const boothNames={
'A-1':'フレーズギャラリー','A-2':'STUDIO696 / ex OVERDRIVE','A-3':'のくちゅるぬ',
'B-1':'ピカットアニメ','B-2':'DIVINE CROSS','B-3':'KISS',
'C-1':'solfa','C-2':'しろくまだんご','C-3':'NewType新宿','C-4':'CranCrown / CranCrownBLACK / onomatope*',
'D-1':'キャラパ！','D-2':'BEEP','D-3':'GALEX SOFT / 七夕プラネット','D-4':'Lycee Overture',
'E-1':'DMM GAMES','E-2':'ドワンゴジェイピーストア','E-3':'Liar-soft','E-4':'羽田プロジェクトR',
'F-1':'SAGA PLANETS','F-2':'Russell','F-3':'CRYSTALiA'}
for (const [id,account] of Object.entries({'A-1':'(from:GalleryPhrase OR from:PhraseGallery)','A-2':'from:STUDIO696','A-3':'from:nocturne_ltd','C-2':'from:ayakaigasaki','D-3':'(from:galex_soft OR from:tanabataplanet)','E-2':'from:dwangojp_store'})){
 source[id].links.push(['本届动态','https://x.com/search?f=live&q='+encodeURIComponent(account+' 電気外 since:2026-11-01 until:2026-12-30')])
}
const ids=Object.keys(boothNames),xy=[[1178,326],[1323,326,171],[1612,326],[990,532],[1177,532],[1364,532,171],...[640,852,960].flatMap(y=>[990,1177,1364,1551].map(x=>[x,y])),[1401,1129],[1509,1129],[1594,1129]]
const labels=['フレーズ\nギャラリー','STUDIO696\nex OVERDRIVE','のくちゅるぬ','ピカット\nアニメ','DIVINE\nCROSS','KISS','solfa','しろくま\nだんご','NewType\n新宿','CranCrown\nほか','キャラパ！','BEEP','GALEX\nSOFT ほか','Lycee\nOverture','DMM\nGAMES','ドワンゴ\nJPストア','Liar-soft','羽田PJ R','SAGA\nPLANETS','Russell','CRYSTALiA']
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),yen=v=>'¥'+v.toLocaleString('en-US'),mobile=()=>matchMedia('(max-width:900px)').matches
const storeKey='denkigai-2026-winter-1',map=$('#viewport'),paper=$('#paper'),side=$('#details'),search=$('#search'),dir=$('#directory'),cart=$('#cart'),modal=$('#modal')
let state={q:{},fav:[],done:{},changes:{},custom:{}},current='F-3',mode='map',zone='',records=[],byKey={},timer
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)))}catch{}
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{toast(tr('saveFailed'))}}
function toast(msg){let t=$('#toast');(document.querySelector('dialog[open]:last-of-type')||document.querySelector('dialog[open]')||document.body).append(t);t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2100)}
function catalog(){
 records=[];byKey={}
 for(let id of ids){
 // IDs in saved lists refer to the original index, independent of display order.
 const booth=source[id]
 const indexed=booth.items.map(([name,price,note,img,series],i)=>({
  id,name,price,note,img,series,key:id+'_'+i,removed:booth.removed?.includes(i),legacy:booth.legacy?.includes(i)
 }))
 const rows=booth.order?[...booth.order,...(booth.legacy||[]),...(booth.removed||[])].map(i=>indexed[i]):indexed
 rows.push(...Object.values(state.custom).filter(a=>a.id===id).map(a=>({...a})))
 for(let p of rows){
 p.limit=Number(p.note?.match(/限\s*(\d+)\s*件/)?.[1]||0)
 p.searchText = norm([p.name,p.series,...['zh','ja','en'].map(lang=>itemNote(p,lang)),state.memo?.[p.key]].filter(Boolean).join(' '))
 p.base=p.price
 if(state.changes[p.key]!=null)p.price=state.changes[p.key]
 p.est=(p.id==='D-2'&&p.price>0||p.note?.includes('网店参考价'))&&state.changes[p.key]==null
 byKey[p.key]=p
 if(!p.removed&&(!p.legacy||state.q[p.key]||state.memo?.[p.key]||state.changes[p.key]!=null))records.push(p)
 }
 }
}
const qty=k=>byKey[k]?.removed?0:state.q[k]||0
const photoURL=img=>'pics/'+img+(/\.(png|webp|jpg)$/.test(img)?'':'.jpg')
const payLabel=id=>source[id].payment?`<small class="paylabel">${esc(term(source[id].payment))}</small>`:''
function withdrawnNotice(){
 const items=Object.values(byKey).filter(p=>p.removed&&state.q[p.key])
 return items.length?`<div class="withdrawn">${items.map(p=>`<p>${p.id} · ${esc(p.name)} × ${state.q[p.key]} ${tr("withdrawn")}</p>`).join('')}<button class="minor" data-action="removeWithdrawn">${tr("removeWithdrawn")}</button></div>`:''
}
function totals(id){
 let count=0,cost=0,unknown=0,approx=0,complete=0,rows=[]
 for(let k of Object.keys(state.q)){
 let p=byKey[k],q=qty(k);if(!p||id&&id!==p.id||!q)continue
 rows.push(p);count+=q;if(p.price==null)unknown+=q;else cost+=q*p.price
 if(p.est)approx+=q;if(state.done[k])complete+=q
 }
 return {count,cost,unknown,approx,complete,rows}
}
function warning(t){
 const messages=[t.unknown?tr('warning',t.unknown):'',t.approx?tr('approx',t.approx):''].filter(Boolean)
 return messages.length?`<div class="warn">${messages.join(' · ')}</div>`:''
}
function gift(id,t){
 if(id==='C-2'&&t.cost>=1000)return `<div class="bonus">${icon('gift')}${tr('raffle',Math.floor(t.cost/1000))}</div>`
 if(!t.cost||id[0]!=='F')return ''
 const saga=id==='F-1',step=saga?3000:5000,n=Math.min(saga?10:Infinity,Math.floor(t.cost/step))
 const message=saga&&n===10?tr('cap'):tr('more',yen(step-t.cost%step))
 return `<div class="bonus">${icon('gift')}${tr(saga?'cards':'lycee',n)} · ${message}</div>`
}
function update(){
 let t=totals(),s=totals(current)
 $('#navcount').textContent=t.count;$('#navcount').hidden=!t.count
 $('.peek .code').textContent=current;$('.peek strong').textContent=boothNames[current]
 $('#cnt').textContent=t.count;$('#sum').textContent=(t.unknown||t.approx?tr('about'):'')+yen(t.cost)
 for(const b of $$('[data-action="bag"]')){
  b.setAttribute('aria-label',[tr('bag'),tr('qty',t.count),yen(t.cost)].join(' · '))
  b.title=tr('bagTitle',t.unknown,t.approx)
 }
 $$('.spot[data-id]').forEach(el=>{
 let id=el.dataset.id,n=totals(id).count
 el.classList.toggle('chosen',id===current);el.classList.toggle('picked',!!n)
 el.setAttribute('aria-pressed',id===current);el.querySelector('u').innerText=n;el.querySelector('u').hidden=!n
 })
 if($('#subtotal'))$('#subtotal').innerHTML=`<div>${tr('subtotal')} · <b>${tr('qty',s.count)}</b></div><strong>${yen(s.cost)}</strong><button class="mobile minor" data-action="bag">${icon("bag")}${tr('shortBag')}</button>${warning(s)}${gift(current,s)}`
 if(cart.open){
 $('#total').innerHTML=`<div>${tr('total')} · <b>${tr('qty',t.count)}</b> · ${tr('bought',t.complete)}</div><strong>${yen(t.cost)}</strong>${warning(t)}<div class="actionrow"><button class="outline" data-action="copy">${icon('copy')}${tr('copy')}</button><button class="outline" data-action="export">${tr('export')}</button><button class="primary" data-action="transfer">${icon("qr")}${tr('transfer')}</button></div>`
 $$('.groupamt').forEach(el=>{let a=totals(el.dataset.id);el.innerText=yen(a.cost);el.closest('section').querySelector('.extra').innerHTML=warning(a)+gift(el.dataset.id,a)})
 }
 $$('.row').forEach(row=>{
 let p=byKey[row.dataset.key],q=qty(p.key),input=row.querySelector('input')
 if(input!==document.activeElement)input.value=q
 row.querySelector('[data-d="-1"]').disabled=!q
 row.querySelector('[data-d="1"]').disabled=q>=(p.limit||999)
 row.classList.toggle('chosenrow',q>0)
 let sum=row.querySelector('.rowtotal');if(sum)sum.innerText=p.price==null?'':'× '+q+' = '+yen(q*p.price)
 })
}
const square=(action,label,ic,extra='')=>`<button class="square" data-action="${action}" aria-label="${label}" title="${label}" ${extra}>${icon(ic)}</button>`
function heart(id){let on=state.fav.includes(id);return `<button class="square heart ${on?'on':''}" data-fav="${id}" aria-label="${tr(on?'removeFav':'addFav')} ${id}" aria-pressed="${on}">${icon('heart')}</button>`}
function link([name,url]){return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon(url.startsWith('https://x.com')?'x':'ext')}${esc(term(name))}</a>`}
const code=id=>`<span class="code">${id}</span>`
function row(p,inCart=false){
 const {name,price,key,note,img}=p,q=qty(key),done=state.done[key],amt=price==null?tr('price'):price===0?tr('free'):yen(price)
 const tags=(note||'').split(' · ').filter(Boolean).map(raw=>({
  label:term(raw), highlight:raw==='新作'||raw==='新品', compact:raw.length<11
 }))
 if(state.memo?.[key])tags.push({label:tr('memo')+' · '+state.memo[key]})
 if(state.changes[key]!=null)tags.push({label:tr('edited'),compact:true})
 if(p.est&&!note?.includes('参考价'))tags.push({label:tr('est'),compact:true})
 const meta=tags.map(({label,highlight,compact})=>{
  const safe=esc(label)
  return highlight?`<b>${safe}</b>`:compact?`<span>${safe}</span>`:safe
 }).join(' ')
 return `<div class="row ${inCart&&done?'done':''}" data-key="${key}">
 ${inCart?`<button class="tick ${done?'on':''}" data-done="${key}" aria-label="${esc(tr('mark',name))}" aria-pressed="${!!done}">${icon(done?'check':'circle')}</button>`:''}
 ${img?`<button class="thumb" aria-haspopup="dialog" aria-controls="modal" data-img="${key}" aria-label="${esc(tr('photo',name))}"><img src="${photoURL(img)}" alt="" loading="lazy"></button>`:''}
 <div class="rowmain"><div class="description"><div class="prod" ${state.custom[key]?'dir="auto"':'lang="ja"'}>${esc(name)}</div>${meta?`<div class="tags">${meta}</div>`:''}</div>
 <div class="line">
 <button class="price ${price==null?'unknown':''}" data-edit="${key}" title="${tr('editTitle')}">${amt} ${icon('edit')}${inCart?'<strong class="rowtotal"></strong>':''}</button>
 <div class="step"><button data-d="-1" aria-label="${esc(tr('less',name))}">${icon('minus')}</button><input aria-label="${esc(tr('number',name))}" inputmode="numeric" maxlength="3" value="${q}"><button data-d="1" aria-label="${esc(tr('increase',name))}">${icon('plus')}</button></div></div></div></div>`
}
function filtersFor(list){
 if(list.length<=12)return ''
 const counts=new Map()
 for(const p of list)if(p.series)counts.set(p.series,(counts.get(p.series)||0)+1)
 const select=counts.size?`<select aria-label="${tr('series')}"><option value="">${tr('allSeries')}</option>${[...counts].map(([s,n])=>`<option value="${esc(s)}">${esc(term(s))} (${n})</option>`).join('')}</select>`:''
 return `<div class="filterbox">${select}<label>${icon('search')}<input type="search" aria-label="${tr('filter')}" placeholder="${tr(select?'character':'filter')}"></label></div><div class="nothing empty" hidden>${tr('nothing')}</div>`
}
function filterProducts(){
 const box=side.querySelector('.filterbox')
 if(!box)return
 const q=norm(box.querySelector('input').value),series=box.querySelector('select')?.value
 let matches=0
 $$('#details .row').forEach(r=>{
  const p=byKey[r.dataset.key]
  r.hidden=!!(series&&series!==p.series)||!p.searchText.includes(q)
  if(!r.hidden)matches++
 })
 $('.nothing').hidden=!!matches
 $('.sub h3 small').textContent=matches
 $('.items').scrollTop=0
}
function renderSide(keep=false){
 const previous=keep&&side.querySelector('.filterbox')
 const filterText=previous?previous.querySelector('input').value:'',series=previous?previous.querySelector('select')?.value:''
 const id=current,b=source[id],list=records.filter(x=>x.id===id),y=keep?$('.items')?.scrollTop:0
 side.innerHTML=`<button class="grip mobile" data-action="hide" aria-label="${tr('collapse')}"></button><div class="top"><div class="head"><div class="hero">${code(id)}<h2 lang="ja">${esc(boothNames[id])}</h2></div>${heart(id)}<button class="mobile square" data-action="hide" aria-label="${tr('closeSheet')}">${icon('close')}</button></div>
 <div class="links">${b.links.map(link).join('')}</div>
 <div class="note">${icon('info')}<span>${esc(I18n.note(id,b.note))}</span></div></div>
 <div class="line sub"><h3>${tr('catalog')}<small>${list.length}</small></h3><button class="minor" data-action="add">${icon('plus')}${tr('add')}</button></div>
 <div class="items scroll">${filtersFor(list)}${list.length?list.map(p=>row(p)).join(''):`<div class="empty">${icon('file')}${tr('pending')}<br>${tr('pendingHint')}<br><button data-action="add" class="minor">${icon('plus')}${tr('manual')}</button></div>`}</div><div class="summary" id="subtotal" aria-live="polite"></div>`
 const box=side.querySelector('.filterbox')
 if(box&&(filterText||series)){
  box.querySelector('input').value=filterText
  if(series&&box.querySelector('select'))box.querySelector('select').value=series
  filterProducts()
 }
 $('.items').scrollTop=y||0;update()
}
function select(id,key){
 if(cart.open)cart.close()
 if($('#left').classList.contains('full'))expand()
 current=id;renderSide()
 if(mobile()){search.blur();side.classList.add('sheet')}
 if(mode!=='map')directory()
 if(key){let el=side.querySelector(`[data-key="${key}"]`);if(el&&!el.hidden){$('.items').scrollTop+=el.getBoundingClientRect().top-$('.items').getBoundingClientRect().top-($('.filterbox')?.offsetHeight||0);el.classList.add('jump')}}
}
function quantity(key,val){
 let p=byKey[key],q=Math.max(0,Math.min(999,p.limit||999,Math.trunc(Number(val)||0)))
 if(p.limit&&val>p.limit)toast(tr('limit',p.limit))
 if(q!==qty(key))delete state.done[key]
 if(q)state.q[key]=q;else delete state.q[key]
 let tick=cart.querySelector('[data-done="'+key+'"]')
 if(tick&&!state.done[key]){tick.closest('.row').classList.remove('done');tick.classList.remove('on');tick.setAttribute('aria-pressed','false');tick.innerHTML=icon('circle')}
 save();update()
}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-_・]/g,'')
function directory(){
 if(mode==='map')return
 let word=norm(search.value.trim()),hits=word?records.filter(p=>p.searchText.includes(word)):[],found=ids.filter(id=>(mode!=='fav'||state.fav.includes(id))&&(!zone||id[0]===zone)&&(!word||norm(id+boothNames[id]).includes(word)||hits.some(p=>p.id===id)))
 dir.innerHTML=`<div class="head"><h2>${tr(word?'results':mode)} <small class="muted">${tr('booths',found.length)}${word?' · '+tr('matches',hits.length):''}</small></h2><button class="minor" data-tab="map">${icon('map')}${tr('back')}</button></div>
 ${!word&&mode==='dir'?`<div class="filters">${['','A','B','C','D','E','F'].map(z=>`<button data-zone="${z}" class="${z===zone?'active':''}">${z||tr('all')}</button>`).join('')}</div>`:''}
 <div class="grid">${found.map(id=>{
 const n=records.filter(p=>p.id===id).length
 return `<div class="entry ${current===id?'sel':''}"><button data-go="${id}">${code(id)}<span>${esc(boothNames[id])}<small>${n?tr('records',n):tr('tbc')}</small></span></button>${heart(id)}</div>`
 }).join('')}</div>
 ${!found.length?`<div class="empty">${icon(mode==='fav'?'heart':'search')}${tr(mode==='fav'?'noFav':'noHit')}</div>`:''}
 ${hits.length?`<h3 class="matches">${tr('events')}</h3>`:''}
 ${hits.map(p=>`<button class="hit" data-go="${p.id}" data-target="${p.key}">${code(p.id)}<span>${esc(p.name)}<small class="muted">${esc(itemNote(p))}</small></span><strong>${p.price==null?tr('tbd'):p.price?yen(p.price):tr('free')}</strong></button>`).join('')}`
}
function switchTab(tab){
 mode=tab;zone='';if(tab!=='search')search.value=''
 side.classList.remove('sheet')
 $$('nav button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab))
 dir.hidden=mode==='map';$('#mapview').hidden=!dir.hidden
 if(dir.hidden){fit();if(mobile())focusBooths()}else{directory();dir.scrollTop=0}
}


function showCart(){
 if(cart.contains($("#toast")))document.body.append($("#toast"))
 let t=totals(),scroll=cart.open?cart.querySelector('.scroll').scrollTop:0
 cart.innerHTML=`<div class="head"><h2>${tr('bag')}</h2><button class="minor" data-action="importLink">${tr('import')}</button>${t.count?`<button class="minor red" data-action="clear">${tr('clear')}</button>`:''}${square('close',tr('close'),'close')}</div>
 <div class="scroll">${withdrawnNotice()}${t.count?ids.map(id=>{
 let a=totals(id);if(!a.count)return ''
 return `<section><div class="cartgroup"><button data-go="${id}">${code(id)}<span>${esc(boothNames[id])}${payLabel(id)}</span></button><strong class="groupamt" data-id="${id}"></strong></div><div class="cartrows">${a.rows.map(p=>row(p,true)).join('')}<div class="extra"></div></div></section>`
 }).join(''):`<div class="empty">${icon('bag')}${tr("empty")}<br>${tr("emptyHint")}<br><button data-action="close" class="primary">${tr("browse")}</button></div>`}</div><div id="total" class="summary" ${!t.count?'hidden':''}></div>`
 if(!cart.open)cart.showModal()
 update();cart.querySelector('.scroll').scrollTop=scroll
}
function exportText(){
 const t=totals(), lines=['電気外祭り 2026 WINTER','12.28　'+tr('address')]
 for(const id of ids){
  const a=totals(id)
  if(!a.count)continue
  lines.push('',[id+'  '+boothNames[id],term(source[id].payment),yen(a.cost),a.unknown?tr('unpriced',a.unknown):''].filter(Boolean).join(' · '))
  for(const p of a.rows){
   const memo=state.memo?.[p.key],q=qty(p.key)
   lines.push((state.done[p.key]?'☑ ':'□ ')+p.name+(memo?' ['+memo+']':'')+' × '+q+'　'+
    (p.price==null?tr('tbd'):yen(q*p.price))+(p.est?' '+tr('est'):'')+(p.note?'  ('+itemNote(p)+')':''))
  }
 }
 lines.push('',[tr('sum'),tr('qty',t.count),yen(t.cost),t.unknown?tr('unpriced',t.unknown):'',t.approx?tr('approx',t.approx):''].filter(Boolean).join(' · '))
 return lines.join('\n')
}
function pop(title,body){
 document.body.append($('#toast'))
 modal.innerHTML=`<div class="head"><h2>${esc(title)}</h2>${square('close',tr('close'),'close')}</div><div class="inside">${body}</div>`;modal.showModal()
}
function refresh(key){
 save();catalog();renderSide(true);directory()
 if(cart.open)showCart()
 if(key){const el=side.querySelector(`[data-key="${key}"]`);if(el&&!el.hidden){$('.items').scrollTop+=el.getBoundingClientRect().top-$('.items').getBoundingClientRect().top-($('.filterbox')?.offsetHeight||0);el.classList.add('jump')}}
}
function edit(key){
 let p=byKey[key],custom=!!state.custom[key],fresh=!p
 pop(fresh?tr('add')+' · '+current:tr('edit'),`<form id="form">
 ${fresh||custom?`<label>${tr('name')}<div class="field"><input required name="name" maxlength="120" placeholder="${tr('nameHint')}" value="${esc(p?.name)}"></div></label>`:`<p>${esc(p.name)}</p>`}
 <label>${tr(fresh||custom?'unitNew':'unit')}<div class="field"><span>¥</span><input name="price" placeholder="${p?.base??tr('pendingPrice')}" inputmode="numeric" maxlength="8" pattern="[0-9]*" value="${p?.price??''}"></div></label>
 <label>${tr('quantity')}<div class="field"><input name="qty" inputmode="numeric" type="number" min="0" required max="${p?.limit||999}" value="${fresh?1:qty(key)}"></div></label>
 <label>${tr('memo')}<div class="field"><input name="memo" value="${esc(state.memo?.[key])}" placeholder="${tr('memoHint')}" maxlength="120"></div></label>
 <div class="actionrow">${custom?`<button type="button" class="outline red" data-action="del">${tr('del')}</button>`:''}<button class="primary">${tr('save')}</button></div></form>`)
 if(custom)$('[data-action="del"]').onclick=()=>{pop(tr('del'),`<p>${esc(tr('deleteHint',p.name))}</p><button class="primary" id="yes">${tr('confirmDel')}</button>`);$('#yes').onclick=()=>{delete state.custom[key];delete state.q[key];delete state.done[key];delete state.memo?.[key];modal.close();refresh()}}
 $('#form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.currentTarget),price=f.get('price')===''?null:Number(f.get('price'))
 if(fresh||custom){
 if(!f.get('name').trim())return toast(tr('require'))
 key=key||'u'+Date.now();state.custom[key]={key,id:p?.id||current,name:f.get('name').trim(),price,note:'手动添加'}
 }else if(price==null||price===p.base)delete state.changes[key];else state.changes[key]=price
 state.memo??={};state.memo[key]=f.get('memo').trim()
 delete state.done[key]
 if(+f.get('qty'))state.q[key]=+f.get('qty');else delete state.q[key]
 modal.close();refresh(key)
 }
}
let scale=1,z=1,x=0,y=0
function paint(){
 $('.focus').textContent=tr(z>1.01?'full':'focus')
 let w=map.clientWidth,h=map.clientHeight,W=2048*scale*z,H=1449*scale*z
 x=W<=w?(w-W)/2:Math.min(0,Math.max(w-W,x))
 y=H<=h?(h-H)/2:Math.min(0,Math.max(h-H,y))
 paper.style.transform=`translate(${x}px,${y}px) scale(${scale*z})`
 $('#percent').innerText=Math.round(100*z)+'%'
 $('[data-action="minus"]').disabled=z<=1;$('[data-action="plus"]').disabled=z>=6
}
function focusBooths(){
 if(z>1.01)return fit()
 z=Math.min(6,map.clientWidth/(scale*835),map.clientHeight/(scale*1010))
 x=map.clientWidth/2-1340*scale*z;y=map.clientHeight/2-761*scale*z
 paint()
}
function fit(){
 if(!map.clientWidth)return
 scale=Math.min(map.clientWidth/2048,map.clientHeight/1449);z=1;x=y=0;paint()
}
function zoom(target,cx=map.clientWidth/2,cy=map.clientHeight/2){
 let old=z;z=Math.min(6,Math.max(1,target))
 x=cx-(cx-x)*z/old;y=cy-(cy-y)*z/old;paint()
}
function expand(){
 let big=$('#left').classList.toggle('full')
 let e=$('[data-action="expand"]');e.innerHTML=icon(big?'close':'expand');e.dataset.label=big?'exit':'expand';e.title=tr(e.dataset.label);e.setAttribute('aria-label',e.title);fit()
}
function initMap(){
 $('#spots').innerHTML=ids.map((id,i)=>{
 let [a,b,w=86]=xy[i],n=labels[i],len=Math.max(...n.split('\n').map(line=>Array.from(line).reduce((s,c)=>s+(c.charCodeAt(0)>255?1:.61),0)))
 return `<button class="spot" data-id="${id}" aria-label="${id} ${esc(boothNames[id])}" title="${id}　${esc(boothNames[id])}" style="left:${a-(i>18?0:8)}px;top:${b-6}px;width:${w+(i>18?0:16)}px;height:98px"><b>${id}</b><span style="font-size:${Math.min(21,(w+(i>18?-4:8))/len)}px">${n}</span><u hidden></u></button>`
 }).join('')+`<button class="spot feature" style="left:807px;top:326px;width:86px;height:87px" data-action="info" data-label="hq"></button><button class="spot feature" style="left:198px;top:705px;width:88px;height:170px" data-action="stage" data-label="stage"></button>`
 new ResizeObserver(()=>{fit();if(mobile()&&map.clientWidth&&!$('#left').classList.contains('full'))focusBooths()}).observe(map)
 map.addEventListener('wheel',e=>{e.preventDefault();const r=map.getBoundingClientRect();zoom(z*Math.exp(-e.deltaY*.0018),e.clientX-r.left,e.clientY-r.top)},{passive:false})
 let pointers=new Map(),moved=false,start
 function points(){let a=[...pointers.values()],p=a[0],q=a[1]||p;return [(p[0]+q[0])/2,(p[1]+q[1])/2,Math.hypot(p[0]-q[0],p[1]-q[1])]}
 map.onpointerdown=e=>{
 if(e.button!==0)return
 if(!pointers.size){moved=false;start=[e.clientX,e.clientY]}else moved=true
 pointers.set(e.pointerId,[e.clientX,e.clientY]);e.target.setPointerCapture(e.pointerId)
 }
 map.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 const [a,b,d]=points(),r=map.getBoundingClientRect()
 if(!moved&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<5)return
 moved=true;map.classList.add('drag');pointers.set(e.pointerId,[e.clientX,e.clientY]);const [c,f,g]=points()
 x+=c-a;y+=f-b
 if(d>0&&g>0)zoom(z*g/d,c-r.left,f-r.top);else paint()
 }
 map.onpointerup=map.onpointercancel=e=>{pointers.delete(e.pointerId);if(!pointers.size)map.classList.remove('drag')}
 map.addEventListener('click',e=>{if(moved&&e.detail)e.stopPropagation()},true)
}
function cleanCart(){if(cart.open&&!cart.querySelector('input:focus')&&[...cart.querySelectorAll('.row')].some(r=>!qty(r.dataset.key)))showCart()}
document.addEventListener('input',e=>{
 const el=e.target
 if(el.closest('.filterbox')){filterProducts();return}
 if(el===search){switchTab(search.value.trim()?'search':'map');return}
 if(el.closest('.step')){
 const k=el.closest('.row').dataset.key
 el.value=el.value.replace(/\D/g,'');quantity(k,el.value)
 if(el.value)el.value=qty(k)
 }
})
document.addEventListener('focusin',e=>{if(e.target.closest('.step'))e.target.select()})
document.addEventListener('focusout',e=>{if(e.target.closest('.step')){e.target.value=qty(e.target.closest('.row').dataset.key);setTimeout(cleanCart,125)}})
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.closest('.step'))e.target.blur()
 if(modal.open||cart.open)return
 if(e.key==='/'&&e.target.tagName!=='INPUT'){e.preventDefault();search.focus()}
 if(e.key==='Escape'){if($('#left').classList.contains('full'))expand();else if(side.classList.contains('sheet'))side.classList.remove('sheet');else switchTab('map')}
})
document.addEventListener('click',async e=>{
 if(e.target.tagName==='DIALOG'){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();return}
 const b=e.target.closest('button');if(!b)return
 const {action,tab,go,target,id,zone:area,fav,d,edit:k,img,done}=b.dataset
 if(tab){search.blur();switchTab(tab);window.scrollTo(0,0);return}
 if(go||id)return select(go||id,target)
 if(area!=null){zone=area;return directory()}
 if(fav){
 if(state.fav.includes(fav))state.fav=state.fav.filter(i=>i!==fav);else state.fav.push(fav)
 save();$$('[data-fav]').filter(a=>a.dataset.fav===fav).forEach(a=>a.outerHTML=heart(fav));if(mode==='fav')directory();return
 }
 if(d){let key=b.closest('.row').dataset.key;quantity(key,qty(key)+Number(d));cleanCart();return}
 if(k)return edit(k)
 if(img){let p=byKey[img];return pop(tr('preview'),`<figure class="product-preview"><img src="${photoURL(p.img)}" alt="${esc(p.name)}"><figcaption>${code(p.id)}<span lang="ja">${esc(p.name)}</span><strong>${p.price==null?tr('missing'):p.price===0?tr('free'):yen(p.price)}</strong></figcaption></figure>`)}
 if(done){state.done[done]=!state.done[done];save();showCart();return}
 switch(action){
 case 'siteqr':showQR(false);break
 case 'transfer':showQR(true);break
 case 'importLink':
 pop(tr('importOld'),`<p>${tr('importHint')}</p><div class="field"><input id="transferInput" autocomplete="off" aria-label="${tr('listURL')}" placeholder="${tr('paste')}"></div><button id="previewImport" class="primary">${tr('show')}</button>`)
 $('#previewImport').onclick=()=>{
  const text=$('#transferInput').value.trim(),i=text.indexOf('#w26=')
  if(i<0)return toast(tr('invalid'))
  modal.close();readTransfer(text.slice(i))
 }
 break
 case 'reopen':select(current);break
 case 'focus':focusBooths();break
 case 'plus':zoom(z*1.35);break
 case 'minus':zoom(z/1.35);break
 case 'reset':fit();break
 case 'original':b.classList.toggle('on',$('#spots').classList.toggle('orig'));b.setAttribute('aria-pressed',b.classList.contains('on'));break
 case 'expand':expand();break
 case 'home':switchTab('map');break
 case 'bag':showCart();break
 case 'removeWithdrawn':
 for(const p of Object.values(byKey))if(p.removed){delete state.q[p.key];delete state.done[p.key]}
 save();showCart();break
 case 'add':edit();break
 case 'close':b.closest('dialog').close();break
 case 'hide':side.classList.remove('sheet');break
 case 'clear':pop(tr('clearTitle'),`<p>${tr('clearHint')}</p><div class="actionrow"><button class="outline" data-action="close">${tr('cancel')}</button><button class="primary" data-action="yesClear">${tr('confirmClear')}</button></div>`);break
 case 'yesClear':state.q={};state.done={};save();modal.close();showCart();break
 case 'copy':try{await navigator.clipboard.writeText(exportText());toast(tr('copied'))}catch{pop(tr('copy'),`<textarea readonly style="width:100%;height:45vh">${esc(exportText())}</textarea>`);$('textarea').select()}break
 case 'export':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+exportText()],{type:'text/plain;charset=utf-8'}));a.download=tr('filename');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);break}
 case 'stage':pop(tr('stageTitle'),`<p>${tr('stageHint')}</p>${link([tr('stageLink'),'https://x.com/denki_guy/status/2135415687107817785'])}`);break
 case 'info':pop('電気外祭り 2026 WINTER',`<p>${tr('date')}<br>${tr('address')}<br>${tr('street')}</p>
  <p>${tr('where')}</p><p>${tr('how')}</p><p>${tr('source')}</p><p>${tr('storage')}</p>
  ${link([tr('site'),'https://denkigai.net/'])}${link([tr('organizer'),'https://x.com/denki_guy'])}${link([tr('mapFile'),'venue.webp'])}`);break
 }
})
for(let dialog of [cart,modal]){
 dialog.addEventListener('close',()=>{if(dialog.contains($('#toast')))document.body.append($('#toast'))})
}
// Change the visible text in place. Keep zoom, booth selection, filters and list state.
$('#language').addEventListener('change',event=>{
 const scroll=dir.scrollTop
 I18n.choose(event.target.value)
 $('.focus').textContent=tr(z>1.01?'full':'focus')
 $('#toast').classList.remove('show')
 renderSide(true)
 directory()
 dir.scrollTop=scroll
})
catalog();initMap();I18n.apply();renderSide()
readTransfer()


// Local, user-initiated snapshot. The fragment is never sent to the web server.
function showQR(withCart){
 if(location.protocol==='file:')return toast(tr('local'))
 const url=new URL(location.href)
 url.search='';url.hash=''
 if(withCart){
  const rows=totals().rows.map(p=>{
   const k=p.key,custom=!!state.custom[k]
   let a=[k,qty(k),custom?p.price:state.changes[k]??null,+!!state.done[k],state.memo?.[k]||'',custom?p.id:'',custom?p.name:'']
   while(a.length>2&&(a[a.length-1]===''||a[a.length-1]===null))a.pop()
   if(a.length===4&&!a[3])a.pop()
   if(a.length===3&&a[2]===null)a.pop()
   return a
  })
  const bytes=new TextEncoder().encode(JSON.stringify([rows,state.fav]))
  if(bytes.length>37000)return toast(tr('tooLong'))
  let data='';for(const v of bytes)data+=String.fromCharCode(v)
  url.hash='w26='+btoa(data).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 }
 const address=url.href
 let picture=''
 if(address.length<=1600){
  const qr=new LocalQR(0,0);qr.addData(address);qr.make()
  const size=qr.getModuleCount()
  let path=''
  for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(qr.isDark(y,x))path+='M'+x+' '+y+'h1v1h-1Z'
  picture=`<svg class="qrcode" viewBox="-4 -4 ${size+8} ${size+8}" shape-rendering="crispEdges" role="img" aria-label="${tr(withCart?'qrList':'qrSite')}"><path fill="#13243a" d="${path}"/></svg>`
 }
 pop(tr(withCart?'transferTitle':'open'),`<div class="qrbox">${picture}<p>${tr(picture?'scan':'noQR')}</p><p>${tr(withCart?'private':'public')}</p><input readonly aria-label="${tr(withCart?'listURL':'url')}" value="${esc(address)}"><button id="copyURL" class="primary">${icon('copy')}${tr(withCart?'copyList':'copySite')}</button></div>`)
 $('.qrbox input').onclick=e=>e.target.select()
 $('#copyURL').onclick=async()=>{
   try{await navigator.clipboard.writeText(address);toast(tr('linkCopied'))}
   catch{const input=$('.qrbox input');input.focus();input.select();input.setSelectionRange(0,input.value.length);toast(tr('selected'))}
 }
}
function readTransfer(input){
 const hash=typeof input==='string'?input:location.hash
 if(!hash.startsWith('#w26='))return
 const code=hash.slice(5)
 if(typeof input!=='string'&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search)
 try{
  if(code.length>50000)throw Error()
  const [rows,favs]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),a=>a.charCodeAt(0))))
  if(!Array.isArray(rows)||!Array.isArray(favs)||!rows.length||rows.length>800||!favs.every(v=>ids.includes(v)))throw Error()
  const used=new Set()
  let n=0,cost=0,unknown=0,overlap=0
  const clean=rows.map(([k,q,price=null,done=0,memo='',id='',name=''])=>{
   if(typeof k!=='string'||used.has(k)||!Number.isInteger(q)||q<1||q>999||![0,1].includes(done)||typeof memo!=='string'||memo.length>120)throw Error()
   if(price!==null&&(!Number.isInteger(price)||price<0||price>99999999))throw Error()
   let custom=null
   if(/^u\d{13}$/.test(k)){
    if(!ids.includes(id)||typeof name!=='string'||!name.trim()||name.length>120)throw Error()
    custom={key:k,id,name,price,note:'手动添加'}
   }else if(!/^[A-F]-[1-4]_\d+$/.test(k)||!byKey[k]||q>(byKey[k].limit||999))throw Error()
   used.add(k)
   if(qty(k)||state.changes[k]!=null||state.memo?.[k]||state.custom[k])overlap++
   const unit=custom?price:price??byKey[k].base
   if(!byKey[k]?.removed){n+=q;if(unit==null)unknown+=q;else cost+=unit*q}
   return {k,q,price,done,memo,custom,title:custom?name:byKey[k].name+(byKey[k].removed?tr('removed'):'')}
  })
  const stats=[tr('qty',n),yen(cost),unknown?tr('unpriced',unknown):'',tr('favoriteCount',favs.length)]
  pop(tr('importTitle'),`<p>${stats.filter(Boolean).join(' · ')}</p><p>${overlap?tr('overwrite',overlap):tr('merge')} ${tr('keep')}</p><div class="previewlist">${clean.map(a=>`<p>${esc(a.title)} × ${a.q}</p>`).join('')}</div><div class="actionrow"><button class="outline" data-action="close">${tr('cancel')}</button><button class="primary" id="confirmImport">${tr('confirmImport')}</button></div>`)
  $('#confirmImport').onclick=()=>{
   state.memo??={}
   for(const {k,q,price,done,memo,custom} of clean){
    if(custom)state.custom[k]=custom
    if(price!==null&&!custom)state.changes[k]=price;else delete state.changes[k]
    state.q[k]=q;state.done[k]=!!done;state.memo[k]=memo
   }
   state.fav=[...new Set([...state.fav,...favs])]
   modal.close();refresh();showCart()
  }
 }catch{toast(tr('corrupt'))}
}
window.addEventListener('hashchange',readTransfer)
let swipeY=null
side.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.grip'))return
 swipeY=e.clientY;e.target.setPointerCapture(e.pointerId)
})
side.addEventListener('pointermove',e=>{
 if(swipeY===null)return
 side.style.transform='translateY('+Math.max(0,e.clientY-swipeY)+'px)'
})
side.onpointerup=side.onpointercancel=e=>{
 if(swipeY!==null&&e.clientY-swipeY>55)side.classList.remove('sheet')
 swipeY=null;side.style.removeProperty('transform')
}

