// Agrega enlaces de publicaciones reales; no se actualizan automáticamente.
// Instagram: {titulo:"Título",url:"https://www.instagram.com/p/.../"}
// YouTube: {titulo:"Título",videoId:"ID_DEL_VIDEO"}
const NOVEDADES={instagram:[],youtube:[]};
NOVEDADES.instagram.forEach(p=>{const a=document.createElement('a');a.href=p.url;a.textContent=p.titulo;const div=document.createElement('div');div.className='post';div.append(a);document.querySelector('#instagram-posts').append(div);});
NOVEDADES.youtube.forEach(p=>{if(!/^[\w-]{11}$/.test(p.videoId))return;const div=document.createElement('div');div.className='post';const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+p.videoId;f.title=p.titulo;f.loading='lazy';f.allowFullscreen=true;div.append(f);document.querySelector('#youtube-posts').append(div);});
