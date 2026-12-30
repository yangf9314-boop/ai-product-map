'use strict'
const $=selector=>document.querySelector(selector),main=$('#view'),modal=$('#modal')
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const base={fav:[],recent:[],own:[],notes:{},levels:{},tasks:{},dark:false,checks:{}}
let data,timeout,db,topics,leaves,items,route,section,crumbs
try{data={...base,...JSON.parse(localStorage.getItem('fei.v1'))}}catch{data=base}
function say(s){$('#notice').textContent=s;$('#notice').classList.add('on');clearTimeout(timeout);timeout=setTimeout(()=>$('#notice').classList.remove('on'),2300)}
function persist(msg){try{localStorage.setItem('fei.v1',JSON.stringify(data));if(msg)say(msg)}catch{say('浏览器未能保存，修改仅在当前页面有效')}}
function btn(act,label,icon='',cls='',arg='',tip=''){
 return `<button type="button" data-act="${act}" data-id="${esc(arg)}" class="${cls}" ${tip?`title="${esc(tip)}" aria-label="${esc(tip)}"`:''}>${icon?ic(icon):''}${label}</button>`
}
const iconBtn=(act,icon,tip,arg='',cls='')=>btn(act,'',icon,'icon '+cls,arg,tip)
const jump=(id,txt,cls='')=>`<a href="#${esc(id)}" class="${cls}">${txt}</a>`
const titles=['知识体系','AI 资源库','项目'],roots=['map','resources','works'],marks=['book','box','folder'],cats=resourceTypes.flat(),allcats=[...workTypes,...cats]
const levels=['尚未学习','能解释','能应用','能独立完成','能复盘与指导']
const colorIcons=['folder','chart','layers','box','notes','code','zap','star','flow','notes','code','chart','book','chat','layers','book','chart']
const entry=(id,title,parents=[],icon='notes',desc='')=>db[id]={id,title,parents,icon,desc}

let filterText='',savedOnly=false,purpose=0
const groupsMap=atlas.map((_,i)=>'g'+i)
const resourceIDs=groups.map((_,i)=>i?'r'+i:'resources')
const mapNav=['map','video','checkup']
const terms=['rag','api','trace','intent','embed','rerank']
function build(){
 db=Object.create(null);topics=[];leaves=[]
 roots.forEach((id,i)=>entry(id,titles[i],[],marks[i]))
 entry('checkup','能力自查',['map'],'check')
 entry('fav','我的收藏',[],'save');entry('recent','最近浏览',[],'clock')
 atlas.forEach(([name,sub,ts],g)=>{
 let gid='g'+g;entry(gid,name,['map'],'book',sub)
 ts.forEach(([title,ls,d,rel,id])=>{
 let topic=entry(id,title,['map',gid],'layers',d)
 topic.related=[...new Set((rel+' '+(extras[id]||'')).split(' ').filter(Boolean))];topics.push(topic)
 topic.leaves=ls.map(([key,text,example])=>{let obj=entry(key,text,[...topic.parents,id],'book',example);obj.leaf=true;leaves.push(obj);return obj})
 })})
 groups.slice(1).forEach((name,i)=>entry('r'+(i+1),name,['resources'],'box'))
 items=[...data.own,...catalog]
 for(let o of items){
  let group=groupByCat[o.cat]||0,parents=workTypes.includes(o.cat)?['works']:group?['resources','r'+group]:['resources']
  if(attached[o.id]){
   const holder=db[attached[o.id]]
   parents=[...holder.parents,holder.id]
  }
  const obj=entry(o.id,o.title,parents,colorIcons[allcats.indexOf(o.cat)]||'notes',o.desc)
  Object.assign(obj,o,{group})
 }
 data.fav=data.fav.filter(id=>db[id]);data.recent=data.recent.filter(id=>db[id])
}
function header(){
 const menus=[groupsMap.concat(['video','checkup']),['r1','r2','r3','r4','r5','r6','r7'],['journal','sales','refund','roi']]
 $('#bar').innerHTML=`<div class="top wrap">${jump('map','<img alt="" width="31" height="31" src="mark.svg"><b>Fei’s Space</b>','brand')}
 <nav aria-label="主导航">${roots.map((r,i)=>`<div class="navItem ${r===section?'active':''}">${jump(r,titles[i])}${btn('menu',ic('right',14),'','caret',r,'展开'+titles[i])}<div class="drop">${menus[i].map(k=>jump(k,ic(db[k].icon,17)+db[k].title)).join('')}</div></div>`).join('')}</nav>
 <div class="tools global">${iconBtn('search','search','全站搜索 ⌘K')}${iconBtn('theme',data.dark?'sun':'moon',data.dark?'浅色模式':'深色模式')}${btn('settings','F','','avatar','','浏览器设置')}</div></div>`
}
const isBoard=()=>[...roots,...resourceIDs,...groupsMap,'video','checkup'].includes(route)
function tabs(list,names,cls='segment'){
 return `<div class="${cls}">${list.map((id,i)=>jump(id,names[i],(id===route||id==='map'&&cls==='segment'&&groupsMap.includes(route))?'chosen':'')).join('')}</div>`
}
function board(o){
 let map=section==='map',lib=section==='resources',reader=['video','checkup'].includes(route)
 let title=map?'AI 产品能力地图':lib?'AI 资源库':'项目'
 let types=map?tabs(mapNav,['知识地图','视频精读','能力自查']):lib?tabs(resourceIDs,groups):''
 let buttons=reader?(route==='video'?`<a class="source" href="video-summary.html" target="_blank" rel="noopener">原版 HTML ${ic('go',16)}</a>`:jump('map','回到知识地图'+ic('arrow',15),'source')):`${btn('saved',`我的收藏 <span id="numFav">${savedCount()}</span>`,'save','filterFav '+(savedOnly?'chosen':''))}<div class="field">${ic('search',15)}<input type="search" aria-label="搜索本栏" id="q" value="${esc(filterText)}" placeholder="${map?'搜索主题、知识点':'搜索标题、内容、标签'}"></div>${map?'':btn('new',lib?'收录资源':'新建项目','add','primary')}`
 let tags=map?tabs(['map',...groupsMap],['全部主题',...atlas.map(g=>g[0])],'chips'):lib?`<div class="chips">${usage.map((label,i)=>btn('purpose',label,'',purpose===i?'chosen':'',i)).join('')}</div>`:''
 return `<div class="boardTop"><div class="wrap"><div class="barline"><h1>${title}</h1>${types}<div class="actions">${buttons}</div></div>${reader?'':`<div class="barline lower">${tags}<small id="counter"></small></div>`}</div></div><div class="wrap content" id="results">${reader?(route==='video'?readVideo():checkup()):''}</div>`
}
const aliases={refund:'退费看板 退款看板 退费率',sales:'销售项目 销售的项目 销售工作台',flow:'日志工作流 日志流程图',loop:'Agent工作思路 Agent流程图 智能体',business:'经营逻辑 业务流程图',cost:'成本计算器 大模型速查 Token计费'}
function match(o){
 const text=[o.title,o.desc,aliases[o.id],o.tags,o.copy,o.sections,o.cat,o.purpose,trail(o),data.notes[o.id]].join(' ').replace(/\s/g,'').toLowerCase()
 return filterText.toLowerCase().split(/\s+/).every(s=>text.includes(s))
}
function savedCount(){return data.fav.filter(i=>db[i].parents[0]===section).length}
function refresh(){
 if(!$('#counter'))return
 const map=section==='map',lib=section==='resources',fav=o=>!savedOnly||data.fav.includes(o.id)
 let list,html='',count
 if(map){
 let ts=topics.filter(t=>t.parents.includes(route))
 let more=items.map(x=>db[x.id]).filter(x=>x.parents.includes(route)&&x.parents[0]==='map'&&x.id!=='video')
 if(!filterText&&!savedOnly){
 list=ts
 count=ts.length+' 个主题 · '+ts.reduce((n,t)=>n+t.leaves.length,0)+' 个知识点'
 }else{
 list=[...ts,...ts.flatMap(t=>t.leaves),...more].filter(x=>match(x)&&fav(x))
 count='共 '+list.length+' 项'
 }
 html=list.map(o=>o.leaves?topicCard(o):resultCard(o)).join('')
 }else{
 list=items.map(x=>db[x.id]).filter(x=>x.parents.includes(route)&&fav(x)&&match(x))
 if(lib){
 list=list.filter(x=>!purpose||x.purpose===usage[purpose])
 const priority=['opensource','skill','ppt','review','brief','interview','guide','dify','cost','models','skills','prompting','cookbook']
 const weight=o=>o.own?-1:priority.includes(o.id)?priority.indexOf(o.id):99
 list.sort((a,b)=>weight(a)-weight(b))
 html=list.map(resourceCard).join('')
 }else{
 if(!savedOnly&&!filterText)list=list.filter(x=>!attached[x.id])
 html=list.map(o=>o.art?projectCard(o):resultCard(o)).join('')
 }
 count='共 '+list.length+(lib?' 个资源':savedOnly||filterText?' 项':' 个项目')
 }
 $('#counter').textContent=count
 $('#numFav').textContent=savedCount()
 $('#results').innerHTML=html?`<div class="grid ${lib?'shelf':''}">${html}</div>`:`<div class="empty">${savedOnly?'当前范围还没有收藏':'没有找到匹配的内容'}　${btn('reset','清除筛选','','source')}</div>`
}
function topicCard(o){
 let g=o.parents[1][1],num=o.leaves.filter(l=>l.id in data.levels).length
 return `<article class="sheet c${g}">${jump(o.id,`<div class="category">${db[o.parents[1]].title}</div><h2>${o.title}</h2><p>${o.desc}</p><footer><span>${o.leaves.length} 个知识点</span>${num?`<span>已自评 ${num}</span>`:''}${ic('arrow',16)}</footer>`)}${favorite(o.id)}</article>`
}
function resultCard(o){
 return `<article class="sheet c${o.parents[0]==='map'?o.parents[1]?.[1]||0:1}">${jump(o.id,`<div class="category">${esc(trail(o,true)||o.cat||'知识体系')}</div><h2>${esc(o.title)}</h2><p>${esc(o.desc)}</p>`)}${favorite(o.id)}</article>`
}
function resourceCard(o,i){
 const folder=(o.group===2||o.group===5)&&o.url?.startsWith('https://github.com/'),copy=o.copy||o.cat===promptType&&o.own
 const act=copy?iconBtn('shortcopy','copy','复制提示词',o.id):o.url?`<a href="${esc(o.url)}" class="icon" target="_blank" rel="noopener noreferrer" aria-label="访问原站">${ic('go')}</a>`:jump(o.id,ic('arrow'),'icon')
 const label=groups[o.group]||o.cat
 return `<article class="resource ${folder?'folder':'paper'} paint${i%8}">${jump(o.id,`<div class="inside"><div class="resourceType">${esc(label)}${folder?'<small>GitHub</small>':''}</div>${folder?`<h2>${esc(o.title)}</h2><p>${esc(o.desc)}</p><i class="stamp">${ic('code',23)}</i>`:`<b class="quotes">“</b><p>${esc(o.copy||o.desc)}</p><h2>${esc(o.title)}</h2>${o.copy?`<small>${esc(o.desc)}</small>`:''}`}</div>`,'mainLink')}<footer><span>${esc(o.purpose||o.tags[0]||'个人收录')}</span>${act}</footer>${favorite(o.id)}</article>`
}
function projectCard(o){
 return `<article class="sheet case c1">${jump(o.id,`${cover(o.art)}<div class="casebody"><div class="category">${o.kind}</div><h2>${o.title}</h2><p>${o.desc}</p><footer>${o.status}${ic('arrow',16)}</footer></div>`)}${favorite(o.id)}</article>`
}
function readVideo(){
 const refs=['map','t01','t03','t02','t31','t10','t12','t30','t32']
 return `<div class="reading video"><div class="between"><span>转了码的刘公子 · 31:16 · B 站视频精读</span><a class="source" href="https://www.bilibili.com/video/BV1t3SgzJEV7/" target="_blank" rel="noopener">观看原视频 ${ic('go',16)}</a></div>${videoParts.brief}
 <section><div class="section-head"><span>02 /</span><h2>分章精读</h2></div>${chapters.map(([url,time,category,title,body],i)=>`<article class="chapter"><a href="${url}" class="source" target="_blank" rel="noopener">${time} · ${category}</a><h3>${title}</h3>${body}${jump(refs[i],db[refs[i]].title+ic('arrow',15),'source')}</article>`).join('')}</section>
 <section>${videoParts.workflows}</section><section>${videoParts.opinions}</section><section>${jump('checkup','开始能力自查'+ic('arrow'),'primary')}</section></div>`
}
function checkup(){
 let refs=['t00','t01','t03','t02','t02','t12','t10','t30']
 return `<div class="reading"><div class="between"><h2>能力自查</h2><small id="done">${checks.filter((_,i)=>data.checks[i]).length} / 8 已完成</small></div><div class="rows">${checks.map((q,i)=>`<div class="row"><label class="task grow"><input type="checkbox" data-check="${i}" ${data.checks[i]?'checked':''}><span>${q}</span></label>${jump(refs[i],'复习'+ic('go',15),'source')}</div>`).join('')}</div><section>${related(['video','flow','cost'],'实践与回顾')}</section></div>`
}
function render(reset=true){
 build()
 route=location.hash.slice(1)||'map'
 if(!db[route])route='map'
 let obj=db[route];crumbs=[...obj.parents,route];section=crumbs[0]
 if(reset){
 if(modal.open)modal.close()
 filterText='';savedOnly=false;purpose=0
 if(obj.cat||obj.leaf||obj.leaves){data.recent=[route,...data.recent.filter(i=>i!==route)].slice(0,50);persist()}
 }
 document.body.classList.toggle('dark',data.dark)
 document.title=(route==='map'?'AI 产品能力地图':obj.title)+' · Fei’s Space'
 header()
 if(isBoard()){main.innerHTML=board(obj);refresh()}
 else{
 let html=obj.cat?detail(obj):section==='map'?knowledge(obj):heading(obj.title,'',section==='recent'&&data.recent.length?btn('clear','清空记录','','pill'):'')+(related(data[section],'共 '+data[section].length+' 条')||'<div class="empty">暂无内容</div>')
 main.innerHTML=`<div class="wrap detail"><div class="crumb">${crumbs.map(i=>jump(i,esc(db[i].title))).join(ic('right',14))}</div>${html}</div>`
 }
 if(obj.widget==='cost')calc()
 if(reset){window.scrollTo(0,0);$('.lesson.focus')?.scrollIntoView({block:'center'})}
}

function favorite(id){let on=data.fav.includes(id);return iconBtn('fav','save',on?'取消收藏':'收藏',id,'bookmark'+(on?' saved':''))}
function trail(o,short=false){return o.parents.slice(short?1:0).map(p=>db[p].title).join(' / ')}
function heading(title,desc='',extra=''){return `<div class="heading"><div><h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>${extra}</div>`}
function groupTitle(title,to='',end=''){return `<div class="between"><h2>${title}</h2>${to?jump(to,'查看全部'+ic('arrow',16),'more'):end}</div>`}
function tile(o){return `<i class="tile c${o.leaf?o.parents[1][1]:(Math.max(0,allcats.indexOf(o.cat))%4)}">${ic(o.icon,19)}</i>`}
function row(o,sub='',end=''){
 return jump(o.id,`${tile(o)}<span class="grow"><strong>${esc(o.title)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span>${end}${ic('right',16)}`,'row')
}
function related(ids,title='相关内容'){
 const links=ids.map(id=>db[id]).filter(Boolean)
 return links.length?`<section>${groupTitle(title)}<div class="rows">${links.map(o=>row(o,trail(o))).join('')}</div></section>`:''
}
function knowledge(o){
 const t=o.leaf?db[o.parents.at(-1)]:o
 return `<div class="reading">${heading(t.title,t.desc)}
 <div class="pills">${t.related.map(id=>jump(id,ic(db[id].icon,16)+db[id].title+ic('go',14),'pill')).join('')}</div>
 ${groupTitle('知识点','',`<small>共 ${t.leaves.length} 项</small>`)}
 <div class="rows">${t.leaves.map((l,i)=>`<div class="lesson ${route===l.id?'focus':''}">${jump(l.id===route?t.id:l.id,`<small>${String(i+1).padStart(2,'0')}</small><strong>${l.title}</strong> <small>${l.id in data.levels?'L'+data.levels[l.id]:'未自评'}</small>${ic('right',17)}`,'row')}
 ${l.id===route?`<div class="practice"><b>实践建议</b><p>${esc(l.desc)}</p><div class="between"><label>掌握度　<select id="level"><option value="">未自评</option>${levels.map((s,j)=>`<option value="${j}" ${data.levels[l.id]==j?'selected':''}>L${j} · ${s}</option>`).join('')}</select></label>${favorite(l.id)}</div>
 <label>我的笔记<textarea id="note" rows="4" placeholder="记录理解、工作实例或下次要验证的问题…">${esc(data.notes[l.id])}</textarea></label><small>更改会自动保存在本浏览器</small></div>`:''}</div>`).join('')}</div></div>`
}
const diagrams={flow:flowSteps,loop:[['接收目标','明确输入、完成标准、允许调用的工具与预算。'],['规划步骤','读取上下文，判断需要补充信息还是执行操作。'],['调用工具','模型建议工具和参数，程序校验权限后执行。'],['观察结果','把结果放回上下文。证据不足时回到规划步骤，超过限制就请求人工处理。'],['检查交付','验证结果是否满足原始目标，给出证据和未解决的问题。']],business:[['线索','从来源、时间与用户标识判断线索是否重复。'],['咨询与试听','区分试听后购买和直接购买，分别计算转化。'],['支付订单','使用订单号关联用户，按支付时间汇总实收金额。'],['服务履约','核对服务记录和未交付部分，定位退费前发生的事件。'],['结算与退费','汇总每单的退款，计算净收款，按原因回看履约环节。']]}
function diagram(key,i=0){
 const arr=diagrams[key]
 return `<div class="steps">${arr.map(([title],j)=>btn('step',title,'',j===i?'primary':'',j)).join(ic('arrow',15))}</div><p><b>0${i+1}　${arr[i][0]}</b>　${arr[i][1]}</p><small>${{loop:'观察结果 → 必要时重新规划，直至完成或触发停止条件。',flow:'证据不足 → 返回汇集输入。提交前需要人工确认。',business:'直购订单可以跳过试听。发生退费时按订单回溯。'}[key]}</small>`
}
function refundView(i=0){
 const records=[[120,8,124000,7400],[152,7,147000,11300],[144,9,159000,9200]]
 let [n,r,a,b]=records[i]
 return `<div class="between"><b>支付月份 · 模拟数据</b><div class="miniTabs">${records.map((_,j)=>btn('month',(j+1)+' 月','',i===j?'chosen':'',j)).join('')}</div></div>
 <div class="numbers"><div><small>退费订单率</small><strong>${(r/n*100).toFixed(2)}%</strong>${r} / ${n} 单</div><div><small>退费金额率</small><strong>${(b/a*100).toFixed(2)}%</strong>¥${b} / ¥${a}</div><div><small>净收款</small><strong>¥${(a-b).toLocaleString()}</strong>实收减已退金额</div></div>
 <b>按服务环节查看退费订单</b>${['开始服务前','服务中','服务结束后'].map((t,j)=>{let v=[[2,5,1],[3,3,1],[1,5,3]][i][j];return `<div class="progress">${t}<meter min="0" max="${r}" value="${v}"></meter>${v} 单</div>`}).join('')}
 <small>按支付后 30 天观察，以每单首次退款发生的环节归类。只用于演示。</small>`
}
function costs(){
 const num=(id,title,v)=>`<label>${title}<input type="number" min="0" ${id.startsWith('pass')?'max="100"':''} step="any" id="${id}" value="${v}"></label>`
 return `<b>用同一批任务比较两种方案</b><p>以下为演示单价（元 / 百万 Token）。请按实际报价与测试结果修改。</p><div class="numbers">${num('tin','每次输入 Token',3000)}${num('tout','每次输出 Token',600)}${num('runs','日调用次数',500)}</div>
 <div class="compare">${[0,1].map(i=>`<div><input aria-label="方案名称" value="模型 ${i?'B':'A'}">${num('in'+i,'输入单价',i?4:2)}${num('out'+i,'输出单价',i?12:8)}${num('pass'+i,'实测通过率（%）',i?95:70)}<output id="result${i}"></output></div>`).join('')}</div>`
}
function calc(){
 const val=id=>Math.max(0,Number($('#'+id).value))
 for(let i of [0,1]){
 let pass=val('pass'+i),count=val('runs')*30,monthly=(val('tin')*val('in'+i)+val('tout')*val('out'+i))*count/1e6
 $('#result'+i).innerHTML=pass>100?'通过率不能超过 100%':`<small>每 30 天模型费用</small><strong>¥${monthly.toFixed(2)}</strong><small>每次有效结果</small><b>${count*pass?'¥'+(monthly*100/count/pass).toFixed(5):'无有效结果'}</b>`
 }}
function widget(o){
 let w=o.widget
 if(!w)return ''
 let html=diagrams[w]?diagram(w):w==='refund'?refundView():w==='cost'?costs():''
 return html?`<div id="widget" class="widget">${html}</div>`:''
}
function detail(o){
 let refs=topics.filter(t=>t.related.includes(o.id)).map(t=>t.id)
 return `<div class="reading"><div class="between"><span class="eyebrow">${esc(o.cat)}${o.status?'　·　'+esc(o.status):''}</span><div class="tools">${o.own?iconBtn('edit','edit','编辑内容'):''}${favorite(o.id)}${iconBtn('link','link','复制链接')}</div></div>
 ${heading(o.title,o.desc)}
 ${o.url?`<a class="primary" href="${esc(o.url)}" target="_blank" rel="noopener noreferrer">${o.link||'打开链接'}${ic('go')}</a>`:''}
 ${o.id==='journal'?jump('flow',ic('flow')+'查看日志工作流'+ic('arrow'),'primary'):o.id==='models'?jump('cost',ic('chart')+'计算模型成本'+ic('arrow'),'primary'):''}
 ${widget(o)}
 ${o.tasks?`<div class="widget"><b>待办清单</b>${o.tasks.map((s,i)=>`<label class="task"><input type="checkbox" data-task="${i}" ${data.tasks[i]?'checked':''}> <span>${s}</span></label>`).join('')}</div>`:''}
 ${o.copy?`<div class="widget">${o.variable?`<label>填入${o.variable}<textarea rows="2" id="variable" placeholder="在此填写内容，实时预览完整提示词"></textarea></label>`:''}<p id="promptText">${esc(o.copy)}</p>${btn('copy','复制全文','copy','primary')}</div>`:''}
 ${o.sections.map(([title,body],i)=>o.widget==='flip'&&i===1?`<details class="widget"><summary>展开应用案例</summary><p>${esc(body)}</p></details>`:`<section class="prose"><h2>${esc(title)}</h2><p>${esc(body)}</p></section>`).join('')}
 ${related(o.related)}${related(refs,'关联知识')} </div>`
}
function pop(title,body){
 modal.innerHTML=`<div class="between"><h2>${title}</h2>${iconBtn('close','close','关闭')}</div>${body}`
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function search(){
 pop('全站搜索',`<input type="search" id="query" placeholder="搜索知识点、项目、资源或笔记…" aria-label="搜索关键词"><div id="hits"></div>`)
 $('#query').focus();results('')
}
function results(str){
 let words=str.trim().toLowerCase().split(/\s+/)
 let list=str.trim()?Object.values(db).map(o=>{
 let score=o.widget?-0.4:o.cat?-0.2:0
 for(let s of words){
 let alias=aliases[o.id]||''
 let k=[o.title+' '+alias,[o.cat,...(o.tags||[])].join(' '),[o.desc,o.sections,trail(o),data.notes[o.id],o.copy].join(' ')].findIndex(x=>x.toLowerCase().replace(/\s/g,'').includes(s))
 if(k<0)return null
 score+=k
 }
 return {o,score}
 }).filter(Boolean).sort((a,b)=>a.score-b.score).map(r=>r.o):['flow','sales','business','refund','cost'].map(i=>db[i])
 $('#hits').innerHTML=`<small>${str.trim()?list.length+' 条结果':'推荐内容'}</small>`+list.map(o=>row(o,trail(o))).join('')+(!list.length?'<p>试试「Agent」或「退费」。</p>':'')
}
function editor(o){
 const options=[['项目',['项目案例']],['AI 资源库',[promptType,skillType,agentType,workflowType,github,news,model]]]
 const curr=o?.cat||(section==='works'?'项目案例':options[1][1][resourceIDs.indexOf(route)-1]||promptType)
 pop(o?'编辑内容':'新建内容',`<form id="editor" data-item="${o?.id||''}">
 <label>归属<select name="cat">${options.map(([label,group])=>`<optgroup label="${label}">${group.map(c=>`<option ${c===curr?'selected':''}>${c}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label>用途<select name="purpose">${usage.slice(1).map(x=>`<option ${(o?.purpose||usage[purpose])===x?'selected':''}>${x}</option>`).join('')}</select></label>
 <label>标题<input name="title" required maxlength="70" pattern=".*\\S.*" value="${esc(o?.title)}" placeholder="给内容起个名字"></label>
 <label>正文<textarea name="body" rows="5" required placeholder="记录观点、实践过程与结论…">${esc(o?.sections[0][1])}</textarea></label>
 <label>链接（可选）<input type="url" name="url" pattern="https?://.+" value="${esc(o?.url)}" placeholder="https://"></label>
 <label>标签（可选，用空格分隔）<input name="tags" maxlength="80" value="${esc(o?.tags.join(' '))}"></label><small>仅保存在此浏览器。知识点笔记可在知识体系内直接填写。</small>
 <div class="between">${o?btn('delete','删除','','danger'):'<span></span>'}<button class="primary" type="submit">保存内容</button></div></form>`)
 modal.querySelector('[name=purpose]').parentElement.hidden=curr===workTypes[0]
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='editor')return
 e.preventDefault()
 let f=Object.fromEntries(new FormData(e.target)),id=e.target.dataset.item||'u'+Date.now(),now=new Date()
 if(!f.body.trim()||!f.title.trim())return say('请填写标题和正文')
 if(f.url&&!/^https?:\/\//i.test(f.url))return say('请输入网页链接')
 const o={id,own:true,updated:now.getTime(),purpose:f.purpose,title:f.title.trim(),cat:f.cat,desc:f.body.trim().slice(0,65),sections:[['正文',f.body.trim()]],url:f.url,tags:f.tags.split(/\s+/).filter(Boolean),related:[],...(f.cat===promptType?{copy:f.body.trim()}:{}),date:[now.getMonth()+1,now.getDate()].map(x=>String(x).padStart(2,'0')).join('.')}
 data.own=[o,...data.own.filter(a=>a.id!==id)];persist('已保存至本浏览器');modal.close();if(route===id)render();else location.hash=id
})
async function copyText(s){
 try{await navigator.clipboard.writeText(s);say('已复制')}catch{pop('选择并复制',`<textarea rows="7">${esc(s)}</textarea>`);modal.querySelector('textarea').select()}
}
document.addEventListener('click',e=>{
 const menu=e.target.closest('.navItem')
 document.querySelectorAll('.navItem.open').forEach(n=>{if(n!==menu||!e.target.closest('.caret'))n.classList.remove('open')})
 let a=e.target.closest('a')
 if(a){if(modal.open)modal.close();if(a.hash==='#'+route&&a.getAttribute('href').startsWith('#'))render();return}
 if(e.target===modal&&!modal.querySelector('form')){let r=modal.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)modal.close();return}
 let b=e.target.closest('[data-act]')
 if(!b)return
 let {act,id}=b.dataset
 switch(act){
 case 'menu':{const on=menu.classList.toggle('open');menu.classList.toggle('closed',!on);break}
 case 'shortcopy':copyText(db[id].copy||db[id].sections[0][1]);break
 case 'purpose':purpose=Number(id);document.querySelectorAll('[data-act=purpose]').forEach(el=>el.classList.toggle('chosen',el===b));refresh();break
 case 'saved':savedOnly=!savedOnly;b.classList.toggle('chosen',savedOnly);refresh();break
 case 'reset':render();break
 case 'theme':data.dark=!data.dark;persist();document.body.classList.toggle('dark',data.dark);header();break
 case 'fav':
 let exists=data.fav.includes(id)
 data.fav=exists?data.fav.filter(v=>v!==id):[id,...data.fav];persist(exists?'已取消收藏':'已添加到我的收藏');b.outerHTML=favorite(id);if(savedOnly)refresh();else if($('#numFav'))$('#numFav').textContent=savedCount();break
 case 'clear':data.recent=[];persist();render(false);break
 case 'month':$('#widget').innerHTML=refundView(+id);break
 case 'step':$('#widget').innerHTML=diagram(db[route].widget,+id);break
 case 'link':copyText(location.href);break
 case 'copy':copyText($('#promptText').textContent);break
 case 'new':editor();break
 case 'edit':editor(db[route]);break
 case 'delete':pop('删除这条内容？','<p>删除后无法恢复。</p>'+btn('erase','确认删除','','danger'));break
 case 'erase':data.own=data.own.filter(o=>o.id!==route);persist('已删除');location.hash=db[route].parents.at(-1);break
 case 'close':modal.close();break
 case 'search':search();break
 case 'settings':pop('空间设置',`<p>笔记、自评、收藏、新建内容与待办保存在此浏览器中，清理站点数据会将它们删除。</p><div class="tools">${jump("fav","我的收藏","pill")}${jump("recent","最近浏览","pill")}${btn('theme','切换主题','moon','pill')}${btn('backup','导出个人数据','notes','primary')}</div>`);break
 case 'backup':{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='Fei-Space.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);break}
 }
})
document.addEventListener('input',({target:t})=>{
 if(t.id==='q'){filterText=t.value;refresh()}
 if(t.id==='query')results(t.value)
 if(t.id==='note'){data.notes[route]=t.value;persist()}
 if(t.id==='variable'){let o=db[route];$('#promptText').textContent=o.copy.replace('{{'+o.variable+'}}',m=>t.value||m)}
 if(t.closest('#widget')&&db[route].widget==='cost')calc()
})
document.addEventListener('change',({target:t})=>{
 if(t.hasAttribute('data-check')){data.checks[t.dataset.check]=t.checked;persist();$('#done').textContent=checks.filter((_,i)=>data.checks[i]).length+' / 8 已完成'}
 if(t.name==='cat')modal.querySelector('[name=purpose]').parentElement.hidden=t.value===workTypes[0]
 if(t.id==='level'){
 if(t.value==='')delete data.levels[route];else data.levels[route]=+t.value
 $('.focus .row small:last-of-type').textContent=t.value===''?'未自评':'L'+t.value;persist('自评已保存')}
 if(t.hasAttribute('data-task')){data.tasks[t.dataset.task]=t.checked;persist()}
})
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!modal.open)search()}
 if(e.key==='Enter'&&e.target.id==='query')$('#hits a')?.click()
 if(e.key==='Escape')document.querySelectorAll('.navItem').forEach(n=>{n.classList.remove('open');n.classList.add('closed')})
})
document.addEventListener('pointerout',e=>{
 const n=e.target.closest('.navItem')
 if(n&&!n.contains(e.relatedTarget))n.classList.remove('closed')
})
window.addEventListener('hashchange',()=>render())
render()
