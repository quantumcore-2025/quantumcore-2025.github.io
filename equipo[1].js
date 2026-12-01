// Añadir únicamente integrantes confirmados. Ejemplo: {nombre:"Nombre completo",foto:"foto.jpg"}
const EQUIPO = [];
const team=document.querySelector('#team');
if(!EQUIPO.length){const p=document.createElement('p');p.className='lead';p.textContent='Próximamente conocerás a los integrantes de nuestra comunidad.';team.append(p);}
EQUIPO.forEach(m=>{const card=document.createElement('article');card.className='tile person';const avatar=document.createElement(m.foto?'img':'div');if(m.foto){avatar.src=m.foto;avatar.alt=m.nombre;avatar.loading='lazy';}else{avatar.className='avatar';avatar.textContent=m.nombre.split(' ').slice(0,2).map(x=>x[0]).join('');}const h=document.createElement('h3');h.textContent=m.nombre;card.append(avatar,h);team.append(card);});
