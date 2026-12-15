'use strict';
const catalog=window.MUSIC_CATALOG, $=id=>document.getElementById(id);
const node=(tag,value)=>{const x=document.createElement(tag);if(value!=null)x.textContent=value;return x};
function icon(id){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use');use.setAttribute('href','#'+id);svg.setAttribute('aria-hidden','true');svg.append(use);return svg}
function option(select,value,label){select.add(new Option(label,value))}
const songs=$('song'),models=$('model'),rail=$('chapters');
const clock=t=>Math.floor(Math.round(t)/60)+':'+String(Math.round(t)%60).padStart(2,'0');
function arrowState(){
 $('prev').disabled=rail.scrollLeft<2;
 $('next').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
}
function loadSong(id,mid){
 const song=catalog.find(s=>s.id===id)||catalog[0]; songs.value=song.id;
 models.replaceChildren();
 for(const v of song.models)option(models,v.id,v.label||v.id);
 const v=song.models.find(m=>m.id===mid)||song.models[0];models.value=v.id;
 const dir='./'+encodeURIComponent(song.id)+'/model/'+encodeURIComponent(v.id)+'/';
 const url=file=>dir+file.split('/').map(encodeURIComponent).join('/');
 const show=(key,str)=>{$(key).textContent=str||'';$(key).hidden=!str};
 for(const [k,val] of Object.entries({album:song.album,piece:song.title,composer:song.artist,caption:song.description,editionName:song.title,version:v.label||v.id}))show(k,val);
 document.title=song.title+' · AI Music Transcription';
 $('art').hidden=!v.image;if(v.image)$('art').src=url(v.image);
 const mb=v.bytes?(v.bytes/1000000).toFixed(1)+' MB · ':'';
 $('size').textContent=mb+'点开后加载完整谱面与音频';
 $('play').href=$('launch').href=url(v.player);
 $('report').hidden=!v.report;if(v.report)$('report').href=url(v.report);
 $('facts').replaceChildren();for(const [value,label]of v.facts||[]){const f=node('div');f.className='fact';f.append(node('b',value),node('small',label));$('facts').append(f)}
 $('resources').replaceChildren();for(const [name,path]of v.files||[]){const f=node('a');f.href=url(path);f.download=path.split('/').pop();f.append(icon('down'),node('span',name));$('resources').append(f)}
 const all=node('a');all.href='https://github.com/DZYCD/AI-Music-Transcription/tree/main/'+dir.slice(2);all.target='_blank';all.rel='noopener';all.append(node('span','全部文件'),icon('external'));$('resources').append(all);
 rail.replaceChildren();$('movements').hidden=!v.chapters?.length;
 for(const [roman,cn,date,en,bar,time,image]of v.chapters||[]){
  const a=node('a'),photo=node('figure'),img=node('img'),h=node('h3');
  a.href=url(v.player)+'#bar='+bar;img.alt='';img.loading='lazy';img.src=url(image||v.image);
  photo.append(img,node('time',clock(time)));h.append(node('span',roman),cn);
  a.append(photo,h,node('p',[date,en].filter(Boolean).join(' · ')));rail.append(a)
 }
 rail.scrollLeft=0;requestAnimationFrame(arrowState);
 $('notes').replaceChildren();$('guide').hidden=!v.notes?.length;
 for(const [title,body] of v.notes||[]){let n=node('div');n.append(node('b',title),node('p',body));$('notes').append(n)}
}
function selectSong(){
 loadSong(songs.value,models.value);
 const u=new URL(location.href);u.searchParams.set('song',songs.value);u.searchParams.set('model',models.value);
 if(location.protocol!=='file:')history.replaceState(null,'',u)
}
for(const song of catalog)option(songs,song.id,song.title);
const params=new URLSearchParams(location.search);loadSong(params.get('song'),params.get('model'));
songs.onchange=models.onchange=selectSong;rail.onscroll=arrowState;window.addEventListener('resize',arrowState);
for(const [key,step]of [['prev',-1],['next',1]])$(key).onclick=()=>rail.scrollBy({left:step*Math.max(rail.clientWidth*.8,(rail.children[1]?.offsetLeft||0)-(rail.children[0]?.offsetLeft||0)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
