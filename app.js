
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const paths={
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
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{toast('浏览器无法保存，请复制购物清单备份')}}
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
 rows.push(...Object.values(state.custom).filter(a=>a.id===id))
 for(let p of rows){
 p.limit=Number(p.note?.match(/限\s*(\d+)\s*件/)?.[1]||0)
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
const payLabel=id=>source[id].payment?`<small class="paylabel">${source[id].payment}</small>`:''
function withdrawnNotice(){
 const items=Object.values(byKey).filter(p=>p.removed&&state.q[p.key])
 return items.length?`<div class="withdrawn">${items.map(p=>`<p>${p.id} · ${esc(p.name)} × ${state.q[p.key]} 已取消销售，未计入总数和金额。</p>`).join('')}<button class="minor" data-action="removeWithdrawn">移除此记录</button></div>`:''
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
function warning(t){let s=[t.unknown?`另有 ${t.unknown} 件待补价，未计入金额`:'',t.approx?`含 ${t.approx} 件参考价`:''].filter(Boolean).join(' · ');return s?`<div class="warn">${s}</div>`:''}
function gift(id,t){
 if(id==='C-2'&&t.cost>=1000)return `<div class="bonus">${icon('gift')}预计可抽奖 ${Math.floor(t.cost/1000)} 次</div>`
 if(!t.cost||id[0]!=='F')return ''
 const saga=id==='F-1',step=saga?3000:5000,n=Math.min(saga?10:Infinity,Math.floor(t.cost/step))
 return `<div class="bonus">${icon('gift')}预计${saga?'':' Lycee '}特典 ${n} 张${saga&&n===10?' · 已达单笔上限':' · 再买 '+yen(step-t.cost%step)+' 多 1 张'}</div>`
}
function update(){
 let t=totals(),s=totals(current)
 $('#navcount').textContent=t.count;$('#navcount').hidden=!t.count
 $('.peek .code').textContent=current;$('.peek strong').textContent=boothNames[current]
 $('#cnt').textContent=t.count;$('#sum').textContent=(t.unknown||t.approx?'约 ':'')+yen(t.cost)
 $('.bag').setAttribute('aria-label','购物清单 '+t.count+' 件 '+yen(t.cost))
 $('.bag').title=`${t.unknown} 件待补价 · ${t.approx} 件参考价`
 $$('.spot[data-id]').forEach(el=>{
 let id=el.dataset.id,n=totals(id).count
 el.classList.toggle('chosen',id===current);el.classList.toggle('picked',!!n)
 el.setAttribute('aria-pressed',id===current);el.querySelector('u').innerText=n;el.querySelector('u').hidden=!n
 })
 if($('#subtotal'))$('#subtotal').innerHTML=`<div>本摊小计　<b>${s.count} 件</b></div><strong>${yen(s.cost)}</strong><button class="mobile minor" data-action="bag">${icon("bag")}清单</button>${warning(s)}${gift(current,s)}`
 if(cart.open){
 $('#total').innerHTML=`<div>预计总花费　<b>${t.count} 件</b> · 已买 ${t.complete} 件</div><strong>${yen(t.cost)}</strong>${warning(t)}<div class="actionrow"><button class="outline" data-action="copy">${icon('copy')}复制清单</button><button class="outline" data-action="export">导出文本</button><button class="primary" data-action="transfer">${icon("qr")}换设备</button></div>`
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
function heart(id){let on=state.fav.includes(id);return `<button class="square heart ${on?'on':''}" data-fav="${id}" aria-label="${on?'取消收藏':'收藏'} ${id}" aria-pressed="${on}">${icon('heart')}</button>`}
function link([name,url]){return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon(url.startsWith('https://x.com')?'x':'ext')}${esc(name)}</a>`}
const code=id=>`<span class="code">${id}</span>`
function row(p,inCart=false){
 const {name,price,key,note,img}=p,q=qty(key),done=state.done[key],amt=price==null?'补单价':price===0?'免费':yen(price)
 let tags=(note||'').split(' · ').filter(Boolean)
 if(state.memo?.[key])tags.push("备注 · "+state.memo[key])
 if(state.changes[key]!=null)tags.push('已改价')
 if(p.est&&!note?.includes('参考价'))tags.push('参考价')
 const meta=tags.map(x=>x==='新作'||x==='新品'?`<b>${x}</b>`:x.length<11?`<span>${esc(x)}</span>`:esc(x)).join(' ')
 return `<div class="row ${inCart&&done?'done':''}" data-key="${key}">
 ${inCart?`<button class="tick ${done?'on':''}" data-done="${key}" aria-label="标记买到 ${esc(name)}" aria-pressed="${!!done}">${icon(done?'check':'circle')}</button>`:''}
 ${img?`<button class="thumb" aria-haspopup="dialog" aria-controls="modal" data-img="${key}" aria-label="查看 ${esc(name)} 商品图"><img src="${photoURL(img)}" alt="" loading="lazy"></button>`:''}
 <div class="rowmain"><div class="description"><div class="prod" lang="ja">${esc(name)}</div>${meta?`<div class="tags">${meta}</div>`:''}</div>
 <div class="line">
 <button class="price ${price==null?'unknown':''}" data-edit="${key}" title="修改单价或款式备注">${amt} ${icon('edit')}${inCart?'<strong class="rowtotal"></strong>':''}</button>
 <div class="step"><button data-d="-1" aria-label="减少 ${esc(name)}">${icon('minus')}</button><input aria-label="数量 ${esc(name)}" inputmode="numeric" maxlength="3" value="${q}"><button data-d="1" aria-label="增加 ${esc(name)}">${icon('plus')}</button></div></div></div></div>`
}
function filtersFor(list){
 if(list.length<=12)return ''
 const counts=new Map()
 for(const p of list)if(p.series)counts.set(p.series,(counts.get(p.series)||0)+1)
 const select=counts.size?`<select aria-label="按作品筛选"><option value="">全部作品</option>${[...counts].map(([s,n])=>`<option value="${esc(s)}">${esc(s)}（${n}）</option>`).join('')}</select>`:''
 return `<div class="filterbox">${select}<label>${icon('search')}<input type="search" aria-label="筛选本摊商品" placeholder="${select?'商品、角色':'筛选本摊商品'}"></label></div><div class="nothing empty" hidden>未找到匹配商品</div>`
}
function filterProducts(){
 const box=side.querySelector('.filterbox')
 if(!box)return
 const q=norm(box.querySelector('input').value),series=box.querySelector('select')?.value
 let matches=0
 $$('#details .row').forEach(r=>{
  const p=byKey[r.dataset.key]
  r.hidden=!!(series&&series!==p.series)||!norm(p.name+' '+p.note+' '+(state.memo?.[p.key]||'')).includes(q)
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
 side.innerHTML=`<button class="grip mobile" data-action="hide" aria-label="向下收起品書き"></button><div class="top"><div class="head"><div class="hero">${code(id)}<h2>${esc(boothNames[id])}</h2></div>${heart(id)}<button class="mobile square" data-action="hide" aria-label="收起">${icon('close')}</button></div>
 <div class="links">${b.links.map(link).join('')}</div>
 <div class="note">${icon('info')}<span>${esc(b.note)}</span></div></div>
 <div class="line sub"><h3>品書き<small>${list.length}</small></h3><button class="minor" data-action="add">${icon('plus')}添加商品</button></div>
 <div class="items scroll">${filtersFor(list)}${list.length?list.map(p=>row(p)).join(''):`<div class="empty">${icon('file')}商品明细待确认<br>可查看上方公告，或先记下想买的商品。<br><button data-action="add" class="minor">${icon('plus')}手动添加</button></div>`}</div><div class="summary" id="subtotal" aria-live="polite"></div>`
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
 if(p.limit&&val>p.limit)toast(`每人限 ${p.limit} 件`)
 if(q!==qty(key))delete state.done[key]
 if(q)state.q[key]=q;else delete state.q[key]
 let tick=cart.querySelector('[data-done="'+key+'"]')
 if(tick&&!state.done[key]){tick.closest('.row').classList.remove('done');tick.classList.remove('on');tick.setAttribute('aria-pressed','false');tick.innerHTML=icon('circle')}
 save();update()
}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-_・]/g,'')
function directory(){
 if(mode==='map')return
 let word=norm(search.value.trim()),hits=word?records.filter(p=>norm(p.name+' '+p.note+' '+(state.memo?.[p.key]||'')).includes(word)):[],found=ids.filter(id=>(mode!=='fav'||state.fav.includes(id))&&(!zone||id[0]===zone)&&(!word||norm(id+boothNames[id]).includes(word)||hits.some(p=>p.id===id)))
 dir.innerHTML=`<div class="head"><h2>${word?'搜索结果':mode==='fav'?'我的收藏':'摊位一览'} <small class="muted">${found.length} 个摊位${word?' · '+hits.length+' 条商品与活动':''}</small></h2><button class="minor" data-tab="map">${icon('map')}返回地图</button></div>
 ${!word&&mode==='dir'?`<div class="filters">${['','A','B','C','D','E','F'].map(z=>`<button data-zone="${z}" class="${z===zone?'active':''}">${z||'全部'}</button>`).join('')}</div>`:''}
 <div class="grid">${found.map(id=>{
 const n=records.filter(p=>p.id===id).length
 return `<div class="entry ${current===id?'sel':''}"><button data-go="${id}">${code(id)}<span>${esc(boothNames[id])}<small>${n?n+' 条记录':'明细待确认'}</small></span></button>${heart(id)}</div>`
 }).join('')}</div>
 ${!found.length?`<div class="empty">${icon(mode==='fav'?'heart':'search')}${mode==='fav'?'点摊位名称旁的爱心，即可收藏。':'没有匹配项，试试其他摊位名或日文商品名。'}</div>`:''}
 ${hits.length?'<h3 class="matches">商品与活动</h3>':''}
 ${hits.map(p=>`<button class="hit" data-go="${p.id}" data-target="${p.key}">${code(p.id)}<span>${esc(p.name)}<small class="muted">${esc(p.note)}</small></span><strong>${p.price==null?'待定':p.price?yen(p.price):'免费'}</strong></button>`).join('')}`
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
 cart.innerHTML=`<div class="head"><h2>购物清单</h2><button class="minor" data-action="importLink">导入</button>${t.count?'<button class="minor red" data-action="clear">清空数量</button>':''}${square('close','关闭','close')}</div>
 <div class="scroll">${withdrawnNotice()}${t.count?ids.map(id=>{
 let a=totals(id);if(!a.count)return ''
 return `<section><div class="cartgroup"><button data-go="${id}">${code(id)}<span>${esc(boothNames[id])}${payLabel(id)}</span></button><strong class="groupamt" data-id="${id}"></strong></div><div class="cartrows">${a.rows.map(p=>row(p,true)).join('')}<div class="extra"></div></div></section>`
 }).join(''):`<div class="empty">${icon('bag')}清单还是空的<br>在品書き中设置数量即可加入。<br><button data-action="close" class="primary">继续逛摊位</button></div>`}</div><div id="total" class="summary" ${!t.count?'hidden':''}></div>`
 if(!cart.open)cart.showModal()
 update();cart.querySelector('.scroll').scrollTop=scroll
}
function exportText(){
 let t=totals(),s=['電気外祭り 2026 WINTER','12.28　東京流通センター 第一展示場 A+B']
 for(let id of ids){let a=totals(id);if(!a.count)continue
 s.push('',id+'  '+boothNames[id]+(source[id].payment?' · '+source[id].payment:'')+'　'+yen(a.cost)+(a.unknown?' + '+a.unknown+' 件待定':''))
 for(let p of a.rows)s.push((state.done[p.key]?'☑ ':'□ ')+p.name+(state.memo?.[p.key]?' ['+state.memo[p.key]+']':'')+' × '+qty(p.key)+'　'+(p.price==null?'待定':yen(qty(p.key)*p.price))+(p.est?' 参考价':'')+(p.note?'  ('+p.note+')':''))
 }
 s.push('',`合计 ${t.count} 件　${yen(t.cost)}${t.unknown?'，另有 '+t.unknown+' 件未计价':''}${t.approx?'，含 '+t.approx+' 件参考价':''}`)
 return s.join('\n')
}
function pop(title,body){
 document.body.append($('#toast'))
 modal.innerHTML=`<div class="head"><h2>${esc(title)}</h2>${square('close','关闭','close')}</div><div class="inside">${body}</div>`;modal.showModal()
}
function refresh(key){
 save();catalog();renderSide(true);directory()
 if(cart.open)showCart()
 if(key){const el=side.querySelector(`[data-key="${key}"]`);if(el&&!el.hidden){$('.items').scrollTop+=el.getBoundingClientRect().top-$('.items').getBoundingClientRect().top-($('.filterbox')?.offsetHeight||0);el.classList.add('jump')}}
}
function edit(key){
 let p=byKey[key],custom=!!state.custom[key],fresh=!p
 pop(fresh?'添加商品 · '+current:'编辑商品',`<form id="form">
 ${fresh||custom?`<label>商品名称<div class="field"><input required name="name" maxlength="120" placeholder="商品名、角色或规格" value="${esc(p?.name)}"></div></label>`:`<p>${esc(p.name)}</p>`}
 <label>单价（留空${fresh||custom?'表示待定':'恢复原价'}）<div class="field"><span>¥</span><input name="price" placeholder="${p?.base??'待确认'}" inputmode="numeric" maxlength="8" pattern="[0-9]*" value="${p?.price??''}"></div></label>
 <label>数量<div class="field"><input name="qty" inputmode="numeric" type="number" min="0" required max="${p?.limit||999}" value="${fresh?1:qty(key)}"></div></label>
 <label>备注<div class="field"><input name="memo" value="${esc(state.memo?.[key])}" placeholder="款式、颜色、购买提醒…" maxlength="120"></div></label>
 <div class="actionrow">${custom?'<button type="button" class="outline red" data-action="del">删除商品</button>':''}<button class="primary">保存</button></div></form>`)
 if(custom)$('[data-action="del"]').onclick=()=>{pop('删除商品',`<p>将从品書き和清单中移除「${esc(p.name)}」。</p><button class="primary" id="yes">确认删除</button>`);$('#yes').onclick=()=>{delete state.custom[key];delete state.q[key];delete state.done[key];delete state.memo?.[key];modal.close();refresh()}}
 $('#form').onsubmit=e=>{
 e.preventDefault();let f=new FormData(e.currentTarget),price=f.get('price')===''?null:Number(f.get('price'))
 if(fresh||custom){
 if(!f.get('name').trim())return toast('请填写商品名称')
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
 $('.focus').textContent=z>1.01?'全图':'摊位区'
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
 let e=$('[data-action="expand"]');e.innerHTML=icon(big?'close':'expand');e.title=big?'退出全屏':'全屏地图';e.setAttribute('aria-label',e.title);fit()
}
function initMap(){
 $('#spots').innerHTML=ids.map((id,i)=>{
 let [a,b,w=86]=xy[i],n=labels[i],len=Math.max(...n.split('\n').map(line=>Array.from(line).reduce((s,c)=>s+(c.charCodeAt(0)>255?1:.61),0)))
 return `<button class="spot" data-id="${id}" aria-label="${id} ${esc(boothNames[id])}" title="${id}　${esc(boothNames[id])}" style="left:${a-(i>18?0:8)}px;top:${b-6}px;width:${w+(i>18?0:16)}px;height:98px"><b>${id}</b><span style="font-size:${Math.min(21,(w+(i>18?-4:8))/len)}px">${n}</span><u hidden></u></button>`
 }).join('')+`<button class="spot feature" style="left:807px;top:326px;width:86px;height:87px" data-action="info" aria-label="主办方本部"></button><button class="spot feature" style="left:198px;top:705px;width:88px;height:170px" data-action="stage" aria-label="DJ 舞台"></button>`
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
 if(img){let p=byKey[img];return pop('商品预览',`<figure class="product-preview"><img src="${photoURL(p.img)}" alt="${esc(p.name)}"><figcaption>${code(p.id)}<span lang="ja">${esc(p.name)}</span><strong>${p.price==null?'待补价':p.price===0?'免费':yen(p.price)}</strong></figcaption></figure>`)}
 if(done){state.done[done]=!state.done[done];save();showCart();return}
 switch(action){
 case 'siteqr':showQR(false);break
 case 'transfer':showQR(true);break
 case 'importLink':
 pop('从旧网站导入清单','<p>在旧网站的购物清单中选择「换设备」，复制清单链接并粘贴到这里。只读取清单，不会访问链接。</p><div class="field"><input id="transferInput" autocomplete="off" aria-label="清单链接" placeholder="粘贴清单链接"></div><button id="previewImport" class="primary">预览清单</button>')
 $('#previewImport').onclick=()=>{
  const text=$('#transferInput').value.trim(),i=text.indexOf('#w26=')
  if(i<0)return toast('请粘贴包含清单的完整链接')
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
 case 'clear':pop('清空购物数量？','<p>保留收藏、商品、备注和修改的单价，移除所有购买数量和已买标记。</p><div class="actionrow"><button class="outline" data-action="close">取消</button><button class="primary" data-action="yesClear">确认清空</button></div>');break
 case 'yesClear':state.q={};state.done={};save();modal.close();showCart();break
 case 'copy':try{await navigator.clipboard.writeText(exportText());toast('清单已复制')}catch{pop('复制清单',`<textarea readonly style="width:100%;height:45vh">${esc(exportText())}</textarea>`);$('textarea').select()}break
 case 'export':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+exportText()],{type:'text/plain;charset=utf-8'}));a.download='電気外祭り2026冬-购物清单.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);break}
 case 'stage':pop('DJ ライブステージ',`<p>舞台在会场西侧，虚线框为站立观赏区。演出安排请查看主办方时间表。</p>${link(['舞台时间表','https://x.com/denki_guy/status/2135415687107817785'])}`);break
 case 'info':pop('電気外祭り 2026 WINTER',`<p>12 月 28 日（周一）10:00–16:00 · 免费入场<br>東京流通センター 第一展示場 A・B ホール<br>東京都大田区平和島 6-1-1</p><p>本部在出入口 ① 西侧。洗手间位于场外，出入口 ③ 可能关闭。</p><p>点击摊位查看品書き。滚轮或双指缩放，拖动平移，点百分比复位。点击价格可以改价和备注。</p><p>资料更新于 2026.12.27，部分按系列收录。未标价商品不计入总额，参考价按估价计入。非实时库存，部分来源含成人向内容。</p><p>购物数量和收藏保存在本浏览器。用购物清单里的「换设备」可以一次性导入另一台设备。普通网址不会包含购物清单。</p>${link(['活动官网','https://denkigai.net/'])}${link(['主办方 X','https://x.com/denki_guy'])}${link(['会场原图','venue.webp'])}`);break
 }
})
for(let dialog of [cart,modal]){
 dialog.addEventListener('close',()=>{if(dialog.contains($('#toast')))document.body.append($('#toast'))})
}
catalog();initMap();renderSide()
readTransfer()


// Local, user-initiated snapshot. The fragment is never sent to the web server.
function showQR(withCart){
 if(location.protocol==='file:')return toast('本地预览无法跨设备扫码，请在网站部署后使用')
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
  if(bytes.length>37000)return toast('清单过长，请导出文本保存')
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
  picture=`<svg class="qrcode" viewBox="-4 -4 ${size+8} ${size+8}" shape-rendering="crispEdges" role="img" aria-label="${withCart?'清单':'网站'}二维码"><path fill="#13243a" d="${path}"/></svg>`
 }
 pop(withCart?'把清单带到另一台设备':'在手机上打开',`<div class="qrbox">${picture}<p>${picture?'用另一台设备扫码，或复制下方链接。':'清单太长，无法扫码，请复制链接。'}</p><p>${withCart?'此链接包含当前购买数量、已买标记、改价、所选商品备注和收藏。仅发给自己或信任的人，导入后两端独立保存。':'任何人都可打开会场地图，无需登录。这个网址不含你的购物清单。'}</p><input readonly aria-label="${withCart?'清单链接':'网页链接'}" value="${esc(address)}"><button id="copyURL" class="primary">${icon('copy')}复制${withCart?'清单':'网页'}链接</button></div>`)
 $('.qrbox input').onclick=e=>e.target.select()
 $('#copyURL').onclick=async()=>{
   try{await navigator.clipboard.writeText(address);toast('链接已复制')}
   catch{const input=$('.qrbox input');input.focus();input.select();input.setSelectionRange(0,input.value.length);toast('已选中链接，请手动复制')}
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
   return {k,q,price,done,memo,custom,title:custom?name:byKey[k].name+(byKey[k].removed?'（已取消销售，不计入合计）':'')}
  })
  pop('导入购物清单',`<p>${n} 件 · ${yen(cost)}${unknown?'，另有 '+unknown+' 件待补价':''} · ${favs.length} 个收藏</p><p>${overlap?'其中 '+overlap+' 项已有本地记录。导入将替换这些商品的数量、价格、备注和已买标记。':'将添加到此浏览器的购物清单。'}其他商品与收藏会保留。</p><div class="previewlist">${clean.map(a=>`<p>${esc(a.title)} × ${a.q}</p>`).join('')}</div><div class="actionrow"><button class="outline" data-action="close">取消</button><button class="primary" id="confirmImport">确认导入</button></div>`)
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
 }catch{toast('清单链接无效或不完整，原清单未更改')}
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

