/* RA Fitness — versão para site próprio: contas reais, dados na nuvem e IA pelo servidor (Supabase).
   Oferece à app uma interface única para sessão, dados e IA, por isso o resto do código não depende do servidor. */
(()=>{
const C=window.FERRO||{},SB=C.supabase||{},$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(k)}catch{}}};
const err=(code,m)=>Object.assign(Error(m||code),{code}),here=()=>location.origin+location.pathname;
let entra;const pronto=new Promise(r=>entra=r);let ses=null,cli=null;
const PT={invalid_credentials:'Email ou palavra-passe errados.',email_not_confirmed:'Falta confirmares o email. Abre a mensagem que te enviámos.',user_already_exists:'Já existe uma conta com este email. Entra ou recupera a palavra-passe.',email_exists:'Já existe uma conta com este email.',weak_password:'Essa palavra-passe é fraca. Usa pelo menos 8 caracteres e evita palavras comuns.',same_password:'A nova palavra-passe tem de ser diferente da atual.',over_email_send_rate_limit:'Já enviámos vários emails. Espera uns minutos e tenta outra vez.',over_request_rate_limit:'Demasiadas tentativas. Espera um pouco.',email_address_invalid:'Esse email não parece válido.',validation_failed:'Confirma os dados e tenta outra vez.',otp_expired:'Esse link já expirou. Pede outro.',signup_disabled:'Os registos estão fechados de momento.',session_expired:'A sessão expirou. Entra outra vez.'};
const diz=e=>PT[e?.code]||(/fetch|network/i.test(e?.message||'')?'Sem ligação ao servidor. Tenta outra vez.':'Não foi possível. Tenta outra vez daqui a pouco.'),ok=r=>{if(r.error)throw r.error;return r.data};

/* ---------- ecrã de entrada ---------- */
let modo='entrar',info='',fotoN='';
const pw=(id,l,ac)=>`<label for="${id}">${l}<span class="pwd"><input id="${id}" name="${id}" type="password" autocomplete="${ac}" minlength="8" maxlength="72" required><button type="button" data-v="${id}" aria-label="Mostrar palavra-passe">Ver</button></span></label>`;
const em=`<label for="n-em">Email<input id="n-em" name="em" type="email" autocomplete="email" maxlength="120" required></label>`;
const T={entrar:['Entrar','Os teus treinos esperam por ti.'],registar:['Criar conta','Leva menos de um minuto.'],recuperar:['Recuperar acesso','Enviamos-te um link para escolheres outra palavra-passe.'],nova:['Nova palavra-passe','Escolhe uma com pelo menos 8 caracteres.'],email:['Confirma o teu email','']};
function ecra(){let e=$('entrar');if(!e){e=document.createElement('div');e.id='entrar';document.body.append(e);e.addEventListener('submit',ev=>{ev.preventDefault();ev.stopPropagation();envia(ev.target)});e.addEventListener('click',ev=>{const b=ev.target.closest('[data-m],[data-v],[data-g]');if(!b)return;ev.stopPropagation();if(b.dataset.v){const i=$(b.dataset.v),v=i.type==='password';i.type=v?'text':'password';b.textContent=v?'Esconder':'Ver'}else if(b.dataset.g){fecha();entra(null)}else{modo=b.dataset.m;info='';ecra()}});e.addEventListener('change',ev=>{if(ev.target.id==='n-ft'){ev.stopPropagation();foto(ev.target.files[0])}})}
 document.documentElement.classList.add('fechado');const v=$('n-em')?.value||'';
 e.innerHTML=`<div class="cx st"><a class="logo" aria-label="RA Fitness"><svg viewBox="85 145 1915 900" aria-hidden="true"><path fill="currentColor" d="M85 145H790A279 279 0 0 1 790 703H610L1045 1045H735L235 555H775A135 135 0 0 0 775 285H205ZM1430 155L2000 1045H1810L1430 445L1065 1005L945 910Z"/><path fill="#ff2b40" d="M1500 870H1628L1738 1045H1610Z"/></svg><span>Fitness</span></a><div class="st" style="gap:6px"><h1>${T[modo][0]}</h1><p class="mut">${esc(info||T[modo][1])}</p></div>${modo==='email'?'<button data-m="entrar">Já confirmei, entrar</button>':`<form class="st" novalidate>
${modo==='registar'?`<div class="row" style="gap:16px"><label class="ft" for="n-ft">${fotoN?`<img src="${fotoN}" alt="">`:'<span>Foto</span>'}<input type="file" id="n-ft" accept="image/jpeg,image/png,image/webp" class="esc"></label><span class="mut sm">Foto opcional</span></div><label for="n-no">Nome<input id="n-no" name="no" autocomplete="name" maxlength="40" required></label>`:''}
${modo==='nova'?'':em}${modo==='entrar'?pw('n-p','Palavra-passe','current-password'):modo==='recuperar'?'':pw('n-p','Palavra-passe (mínimo 8 caracteres)','new-password')+pw('n-c','Repete a palavra-passe','new-password')}
${modo==='registar'?'<label class="ck" for="n-id"><input type="checkbox" id="n-id" name="id">Tenho 18 anos ou mais</label>':''}<p class="err" id="n-er" role="alert"></p><button class="pri">${{entrar:'Entrar',registar:'Criar conta',recuperar:'Enviar link',nova:'Guardar palavra-passe'}[modo]}</button></form>`}
<div class="st" style="gap:4px;justify-items:start">${modo==='entrar'?'<button class="bare" data-m="registar">Ainda não tenho conta</button><button class="bare" data-m="recuperar">Esqueci-me da palavra-passe</button><button class="bare" data-g="1">Experimentar sem conta</button><span class="mut sm">Sem conta, os dados ficam só neste browser.</span>':modo==='nova'?'':'<button class="bare" data-m="entrar">Voltar a entrar</button>'}</div></div>`;if($('n-em'))$('n-em').value=v}
const fecha=()=>{$('entrar')?.remove();document.documentElement.classList.remove('fechado')};
async function foto(f){if(!f)return;try{const b=await createImageBitmap(f),l=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(b,(b.width-l)/2,(b.height-l)/2,l,l,0,0,160,160);fotoN=c.toDataURL('image/jpeg',.82);document.querySelector('#entrar .ft').innerHTML=`<img src="${fotoN}" alt=""><input type="file" id="n-ft" accept="image/jpeg,image/png,image/webp" class="esc">`}catch{$('n-er').textContent='Não consegui abrir essa imagem.'}}
async function envia(fm){const o=Object.fromEntries(new FormData(fm)),p=o['n-p']||'',e=(o.em||'').trim().toLowerCase(),b=fm.querySelector('.pri'),fal=(m,id)=>{$('n-er').textContent=m;id&&$(id)?.focus()};
 if(modo==='registar'&&!(o.no||'').trim())return fal('Escreve o teu nome.','n-no');if(modo!=='nova'&&!/^\S+@\S+\.\S{2,}$/.test(e))return fal('Escreve um email válido.','n-em');if(modo!=='recuperar'&&p.length<(modo==='entrar'?1:8))return fal(modo==='entrar'?'Escreve a palavra-passe.':'A palavra-passe tem de ter pelo menos 8 caracteres.','n-p');if(['registar','nova'].includes(modo)&&p!==o['n-c'])return fal('As duas palavras-passe não são iguais.','n-c');if(modo==='registar'&&!o.id)return fal('A RA Fitness é para maiores de 18 anos.','n-id');
 const t=b.textContent;b.disabled=true;b.textContent='Um momento…';$('n-er').textContent='';
 try{if(modo==='entrar'){const d=ok(await cli.auth.signInWithPassword({email:e,password:p}));await dentro(d.session)}
  else if(modo==='registar'){const no=o.no.trim().slice(0,40);LS.set('ferro-novo:'+e,{nome:no,foto:fotoN});const d=ok(await cli.auth.signUp({email:e,password:p,options:{data:{nome:no},emailRedirectTo:here()}}));if(d.session)await dentro(d.session);else if(d.user&&d.user.identities&&!d.user.identities.length)throw{code:'user_already_exists'};else{modo='email';info=`Enviámos um link para ${e}. Abre-o para ativares a conta. Se não chegar em poucos minutos, vê no spam.`;ecra()}}
  else if(modo==='recuperar'){ok(await cli.auth.resetPasswordForEmail(e,{redirectTo:here()}));modo='entrar';info=`Se existir uma conta com ${e}, vais receber um link para escolher outra palavra-passe.`;ecra()}
  else{ok(await cli.auth.updateUser({password:p}));await dentro(ok(await cli.auth.getSession()).session)}}
 catch(x){console.warn(x?.code||x);const er=$('n-er');if(er)er.textContent=diz(x)}finally{if(b.isConnected){b.disabled=false;b.textContent=t}}}
async function dentro(s){ses=s;fecha();const e=s.user.email,n=LS.get('ferro-novo:'+e);if(n){try{const d=doc('data/users/'+s.user.id+'/conta');if(!(await d.get()).exists)await d.set({nome:n.nome,foto:n.foto||''});LS.del('ferro-novo:'+e)}catch{}}entra(s)}

/* ---------- base de dados: tabela docs (privada) e partilhado (suporte, configuração) ---------- */
const cod=(e,st)=>{const c=e?.code||'';return c==='42501'||st===403?'permission_denied':c==='53100'?'resource_exhausted':['23514','22P02'].includes(c)?'recusado':'unavailable'};
// sem rede ou com a sessão ainda por renovar não há recusa: é para tentar mais tarde
const rz=async q=>{if(!navigator.onLine)throw err('unavailable');if(!(await cli.auth.getSession()).data.session)throw err('unavailable');let r;try{r=await q}catch(e){throw err('unavailable')}if(r.error){const c=cod(r.error,r.status);console.warn('bd',r.status,r.error.code,r.error.message);throw err(c)}return r.data};
const onde=p=>{const m=p.match(/^data\/users\/([^/]+)\/?(.*)$/);return m?{t:'docs',u:m[1],p:m[2]}:{t:'partilhado',p}};
const sn=(id,d)=>({id,exists:d!==undefined,data:()=>d,metadata:{fromCache:false}});
const doc=p=>{const o=onde(p),id=p.split('/').pop(),f=q=>{q=q.eq('path',o.p);return o.u?q.eq('user_id',o.u):q};return{
 get:async()=>{const d=await rz(f(cli.from(o.t).select('data')));return sn(id,d[0]?.data)},
 set:async v=>{await rz(cli.from(o.t).upsert({...(o.u?{user_id:o.u}:{}),path:o.p,data:v},{onConflict:o.u?'user_id,path':'path'}))},
 delete:async()=>{await rz(f(cli.from(o.t).delete()))}}};
const col=(p,w=[],o=null,l=1000)=>({where:(...a)=>col(p,[...w,a],o,l),orderBy:(f,d='asc')=>col(p,w,[f,d],l),limit:n=>col(p,w,o,n),get:async()=>{const k=onde(p),pre=k.p?k.p+'/':'',a=[];for(let i=0;;i+=1000){let q=cli.from(k.t).select('path,data').like('path',pre.replace(/_/g,'\\_')+'%').order('path').range(i,i+999);if(k.u)q=q.eq('user_id',k.u);const d=await rz(q);a.push(...d);if(d.length<1000)break}
 let r=a.filter(x=>!x.path.slice(pre.length).includes('/')).map(x=>sn(x.path.split('/').pop(),x.data));for(const[f,op,v]of w)r=r.filter(s=>{const x=s.data()[f];return op==='<'?x<v:op==='>='?x>=v:op==='>'?x>v:op==='<='?x<=v:x===v});if(o)r.sort((x,y)=>{const m=x.data()[o[0]],n=y.data()[o[0]];return(m<n?-1:m>n?1:0)*(o[1]==='desc'?-1:1)});return{docs:r.slice(0,l),metadata:{fromCache:false}}}});

/* ---------- IA pelo servidor ---------- */
const fn=async(n,b,signal)=>{let r;const s=(await cli.auth.getSession()).data.session;if(!s)throw err('session_expired');try{r=await fetch(SB.url.replace(/\/$/,'')+'/functions/v1/'+n,{method:'POST',signal,headers:{authorization:'Bearer '+s.access_token,apikey:SB.chave,'content-type':'application/json'},body:JSON.stringify(b)})}catch(e){throw e.name==='AbortError'?err('cancelled'):err('unavailable','Sem ligação ao servidor.')}if(!r.ok){const j=await r.json().catch(()=>({}));throw err(j.code||'servidor',PT[j.code]||'O servidor não conseguiu responder.')}return r};
async function gira(b,signal,onText,antes){const r=await fn('ia',b,signal),rd=r.body.getReader(),dc=new TextDecoder;let bf='',tx='',bl=[],stop='';try{for(;;){const{done,value}=await rd.read();if(done)break;bf+=dc.decode(value,{stream:true});const ls=bf.split('\n');bf=ls.pop();for(const l of ls){if(!l.startsWith('data:'))continue;let d;try{d=JSON.parse(l.slice(5))}catch{continue}
  if(d.type==='content_block_start')bl[d.index]={...d.content_block,...(d.content_block.type==='tool_use'?{j:''}:{text:d.content_block.text||''})};else if(d.type==='content_block_delta'){const c=bl[d.index];if(d.delta.type==='text_delta'){c.text+=d.delta.text;tx+=d.delta.text;onText?.({text:antes+tx})}else if(d.delta.type==='input_json_delta')c.j+=d.delta.partial_json}else if(d.type==='message_delta')stop=d.delta.stop_reason||stop;else if(d.type==='error')throw err(d.error?.type==='overloaded_error'?'rate_limited':'ia')}}}catch(e){throw e.name==='AbortError'?Object.assign(err('cancelled'),{text:antes+tx}):e}
 return{tx,stop,c:bl.filter(Boolean).map(c=>c.type==='tool_use'?{type:'tool_use',id:c.id,name:c.name,input:c.j?JSON.parse(c.j):{}}:{type:'text',text:c.text}).filter(c=>c.type!=='text'||c.text)}}
const b64=async f=>{const b=await createImageBitmap(f),k=Math.min(1,1280/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85).split(',')[1]};
async function sample(m,o={}){let ms=typeof m==='string'?[{role:'user',content:m}]:m.map(x=>({role:x.role,content:x.content}));ms=ms.reduce((a,x)=>{const z=a.at(-1);z&&z.role===x.role?z.content+='\n\n'+x.content:a.push({...x});return a},[]);
 if(o.images){const l=[].concat(o.images),im=await Promise.all(l.map(async f=>({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await b64(f)}}))).catch(()=>{throw err('image_rejected')});ms.at(-1).content=[...im,{type:'text',text:ms.at(-1).content}]}
 const tl=(o.tools||[]).map(t=>({name:t.name,description:t.description,input_schema:t.inputSchema}));let all='';
 for(let k=0;k<6;k++){const r=await gira({messages:ms,...(tl.length?{tools:tl}:{}),json:!!o._j},o.signal,o.onText,all);all+=r.tx;if(r.stop==='refusal')throw err('refused');if(r.stop!=='tool_use')return{text:all};ms.push({role:'assistant',content:r.c});const res=[];for(const c of r.c.filter(c=>c.type==='tool_use')){let out,bad=false;try{out=await o.tools.find(t=>t.name===c.name).execute(c.input)}catch(e){out=e.message;bad=true}res.push({type:'tool_result',tool_use_id:c.id,content:typeof out==='string'?out:JSON.stringify(out),...(bad?{is_error:true}:{})})}ms.push({role:'user',content:res});if(all)all+='\n\n'}return{text:all}}
sample.json=async(p,o={})=>{const{text}=await sample(p,{...o,_j:1}),i=text.search(/[[{]/),j=Math.max(text.lastIndexOf('}'),text.lastIndexOf(']'));try{return JSON.parse(text.slice(i,j+1))}catch{throw err('invalid_json')}};
sample.limits=async()=>({tools:true,images:true});
const baixa={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}};
const user={id:async()=>ses.user.id,can:async()=>null,isOwner:async()=>{const r=await cli.rpc('e_dono');return r.data===true}};
window.FerroServicos={use:async n=>{await pronto;if(n==='downloads')return baixa;if(!ses)return null;return{db:{doc,collection:p=>col(p)},user,sample:C.ia===false?null:sample}[n]??null}};

/* ---------- o que a página Conta usa ---------- */
const entraCom=async p=>{const r=await cli.auth.signInWithPassword({email:ses.user.email,password:p});if(r.error)throw Error(r.error.code==='invalid_credentials'?'A palavra-passe atual não está certa.':diz(r.error));ses=r.data.session};
const tra=async f=>{try{return await f()}catch(e){throw Error(PT[e?.code]||(e?.code?diz(e):e.message))}};
window.FerroNuvem={three:'vendor/three.min.js',fflate:'vendor/fflate.js',get conta(){return ses?{email:ses.user.email,criada:ses.user.created_at,confirmado:!!ses.user.email_confirmed_at}:null},
 mudarEmail:e=>tra(async()=>{ok(await cli.auth.updateUser({email:e.trim().toLowerCase()},{emailRedirectTo:here()}))}),
 mudarPasse:async(a,n)=>{await entraCom(a);await tra(async()=>{ok(await cli.auth.updateUser({password:n}))})},
 sair:async()=>{await cli.auth.signOut({scope:'local'});location.hash='';location.reload()},abrir:()=>{location.hash='';location.reload()},
 eliminar:async p=>{try{await fn('conta-apagar',{passe:p})}catch(e){throw Error(e.code==='invalid_credentials'?'A palavra-passe não está certa.':e.message)}await cli.auth.signOut({scope:'local'}).catch(()=>{});setTimeout(()=>{location.hash='';location.reload()},50)},
 strava:C.strava?{estado:async()=>(await fn('strava',{acao:'estado'})).json(),ligar:async()=>(await(await fn('strava',{acao:'ligar'})).json()).url,atividades:async()=>(await(await fn('strava',{acao:'atividades'})).json()).l,desligar:async()=>{await fn('strava',{acao:'desligar'})}}:null};

/* ---------- arranque ---------- */
document.addEventListener('DOMContentLoaded',async()=>{
 if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
 if(!/^https?:\/\//.test(SB.url||'')||!SB.chave){document.body.insertAdjacentHTML('beforeend','<div id="entrar"><div class="cx st"><h1>Falta configurar</h1><p>Abre o ficheiro config.js e preenche o endereço e a chave pública do teu projeto Supabase.</p></div></div>');document.documentElement.classList.add('fechado');return}
 const rec=/type=recovery/.test(location.hash+location.search),eh=new URLSearchParams(location.hash.slice(1)),erroL=eh.get('error_code');
 cli=supabase.createClient(SB.url,SB.chave,{auth:{persistSession:true,autoRefreshToken:navigator.onLine,detectSessionInUrl:true,flowType:'implicit',storageKey:'ferro-sessao'}});
 let recu=rec;cli.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')recu=true;if(s&&ses)ses=s;if(ev==='SIGNED_OUT'&&ses){ses=null;setTimeout(()=>location.reload(),60)}});
 addEventListener('online',()=>cli.auth.startAutoRefresh());addEventListener('offline',()=>cli.auth.stopAutoRefresh());
 const guard=LS.get('ferro-sessao');if(!navigator.onLine&&guard?.user){ses=guard;fecha();return entra(ses)}
 const{data,error}=await cli.auth.getSession();
 // sem rede: abre com a sessão guardada neste aparelho; os pedidos seguem quando a ligação voltar
 if(!data.session&&guard?.user&&error?.name==='AuthRetryableFetchError'){ses=guard;fecha();return entra(ses)}
 if(/access_token|error_code/.test(location.hash))history.replaceState(null,'',here());
 if(recu&&data.session){modo='nova';ses=data.session;return ecra()}
 if(data.session)return dentro(data.session);if(erroL)info=PT[erroL]||'Esse link já não é válido. Pede outro.';ecra()});
})();
