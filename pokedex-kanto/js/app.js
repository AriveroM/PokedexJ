var activeType='all',searchQ='';
function getEl(id){return document.getElementById(id);}

function cardBg(types){
  var c1=TC[types[0]]||'#555',d1=TCD[types[0]]||'#111';
  if(types.length===1)return 'background:linear-gradient(170deg,'+d1+' 0%,'+c1+' 100%)';
  var c2=TC[types[1]]||'#555',d2=TCD[types[1]]||'#111';
  return 'background:linear-gradient(170deg,'+d1+' 0%,'+c1+' 42%,'+c2+' 58%,'+d2+' 100%)';
}

// Build type filters
var tf=getEl('typeFilters');

TYPES_ORDER.forEach(function(t){
  var btn=document.createElement('button');
  btn.className='tb'+(t==='all'?' on':'');
  btn.dataset.t=t;
  if(t==='all'){
    btn.classList.add('tb-all');
    btn.style.borderColor='#00e5ff';
    btn.textContent=TYPES_ES[t];
  } else if(TC[t]){
    btn.style.background=TC[t];
    btn.title=TYPES_ES[t]||t;
    var icon=document.createElement('img');
    icon.src='https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/'+t+'.svg';
    icon.alt=t;
    icon.onerror=function(){this.style.display='none';};
    btn.appendChild(icon);
  }
  btn.addEventListener('click',function(){
    activeType = (activeType === t && t !== 'all') ? 'all' : t;
    document.querySelectorAll('.tb').forEach(function(x){x.classList.toggle('on',x.dataset.t===activeType);});
    paint();
  });
  tf.appendChild(btn);
});

getEl('search').addEventListener('input',function(e){searchQ=e.target.value.toLowerCase().trim();paint();});



function paint(){
  var list=DB.filter(function(p){
    var t=activeType==='all'||p.types.indexOf(activeType)>-1;
    var s=!searchQ||p.name.indexOf(searchQ)>-1||String(p.id).padStart(3,'0').indexOf(searchQ)>-1;
    return t&&s;
  });
  getEl('counter').textContent=list.length+'/151';
  if(!list.length){getEl('app').innerHTML='<div class="empty">😔 Sin resultados</div>';return;}
  getEl('app').innerHTML='<div class="grid" id="grid"></div>';
  var g=getEl('grid');

  list.forEach(function(p,i){
    var card=document.createElement('div');
    card.className='card';
    card.setAttribute('style',cardBg(p.types));
    card.style.animationDelay=Math.min(i*10,140)+'ms';

    var numEl=document.createElement('div');
    numEl.className='card-num';
    numEl.textContent='#'+String(p.id).padStart(3,'0');

    var art=document.createElement('div');
    art.className='card-art';
    if(p.img){
      var img=document.createElement('img');
      img.className='card-sprite';
      img.src=p.img;
      img.alt=p.name;
      img.loading='lazy';
      img.onerror=function(){this.style.display='none';};
      art.appendChild(img);
    }

    var footer=document.createElement('div');
    footer.className='card-footer';
    var nameEl=document.createElement('div');
    nameEl.className='card-name';
    nameEl.textContent=p.name.replace(/-/g,' ');
    var typesEl=document.createElement('div');
    typesEl.className='card-types';
    p.types.forEach(function(t){
      var b=document.createElement('span');
      b.className='tbadge';
      b.style.background=TC[t];
      b.style.borderColor=TC[t];
      var icon=document.createElement('img');
      icon.src='https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/'+t+'.svg';
      icon.alt=t;
      icon.onerror=function(){this.style.display='none';};
      b.appendChild(icon);
      typesEl.appendChild(b);
    });
    footer.appendChild(nameEl);
    footer.appendChild(typesEl);

    card.appendChild(numEl);
    card.appendChild(art);
    card.appendChild(footer);
    card.addEventListener('click',function(){openModal(p);});
    g.appendChild(card);

  });
}

function openModal(p){
  var imgHtml=p.img?'<img class="msprite" src="'+(p.img_anim||p.img)+'" alt="'+p.name+'" onerror="this.src=\''+p.img+'\'">'  :'';
  var typeHtml=p.types.map(function(t){
    return '<span class="tbadge" style="background:'+TC[t]+';border-color:'+TC[t]+';width:28px;height:28px;margin-right:6px">'+
      '<img src="https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/'+t+'.svg" alt="'+t+'" style="width:18px;height:18px;filter:brightness(0) invert(1)" onerror="this.style.opacity=0">'+
      '</span>';
  }).join('');
  var statHtml=p.stats.map(function(s){
    var pct=Math.min((s.base/255)*100,100),c=SC[s.name]||'#888';
    return '<div class="srow"><span class="slabel">'+(SL[s.name]||s.name)+'</span><span class="sval" style="color:'+c+'">'+s.base+'</span><div class="sbarbg"><div class="sbar" style="width:0%;background:'+c+'" data-p="'+pct+'"></div></div></div>';
  }).join('');
  getEl('modalContent').innerHTML=
    '<div class="modal-hero" style="'+cardBg(p.types)+'">'+imgHtml+
    '<div class="minfo"><div class="mnum">#'+String(p.id).padStart(3,'0')+'</div>'+
    '<div class="mname">'+p.name.replace(/-/g,' ')+'</div>'+
    '<div>'+typeHtml+'</div></div></div>'+
    '<div class="meta">'+
    '<div class="mbox"><div class="mboxl">Altura</div><div class="mboxv">'+(p.h/10).toFixed(1)+' m</div></div>'+
    '<div class="mbox"><div class="mboxl">Peso</div><div class="mboxv">'+(p.w/10).toFixed(1)+' kg</div></div>'+
    '</div><div class="stitle">Estadísticas base</div>'+statHtml;
  // Team button
  var inTeam = !!team.find(function(m){ return m.id === p.id; });
  var teamFull = team.length >= 6 && !inTeam;
  var btnClass = inTeam ? 'in-team' : (teamFull ? 'full' : 'can-add');
  var btnLabel = inTeam ? 'EN TU EQUIPO' : (teamFull ? 'EQUIPO COMPLETO' : 'AÑADIR AL EQUIPO');
  var teamBtnHtml = '<button class="team-add-btn '+btnClass+'" id="modal-team-btn">'+
    '<span class="btn-pokeball"></span>'+btnLabel+'</button>';
  getEl('modalContent').innerHTML += teamBtnHtml;

  getEl('modalBg').classList.add('open');

  // Bind team button
  var teamBtn = document.getElementById('modal-team-btn');
  if(teamBtn && !inTeam && !teamFull){
    teamBtn.addEventListener('click', function(){
      addToTeam(p);
      getEl('modalBg').classList.remove('open');
    });
  }
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    document.querySelectorAll('.sbar').forEach(function(b){b.style.width=b.dataset.p+'%';});
  });});
}

getEl('modalClose').addEventListener('click',function(){getEl('modalBg').classList.remove('open');});
getEl('modalBg').addEventListener('click',function(e){if(e.target===getEl('modalBg'))getEl('modalBg').classList.remove('open');});
paint();
renderTeam();


var selectedItemData = null;
var selectedMemberIdx = null;

function openTeamView(){
  renderTeamView();
  document.getElementById('team-view').classList.add('open');
  initDragDrop();
}
function closeTeamView(){
  document.getElementById('team-view').classList.remove('open');
  selectedItemData = null; selectedMemberIdx = null;
  renderTeam();
}

function selectItem(el){
  document.querySelectorAll('.tv-item').forEach(function(i){ i.classList.remove('selected-item'); });
  el.classList.add('selected-item');
  selectedItemData = JSON.parse(el.dataset.item);
  if(selectedMemberIdx !== null) equipItem(selectedMemberIdx);
}

function selectMember(idx){
  selectedMemberIdx = idx;
  document.querySelectorAll('.tv-member').forEach(function(m){ m.classList.remove('selected'); });
  var members = document.querySelectorAll('.tv-member');
  if(members[idx]) members[idx].classList.add('selected');
  if(selectedItemData !== null) equipItem(idx);
}

function equipItem(idx){
  if(selectedItemData === null) return;
  equippedItems[team[idx].id] = selectedItemData;
  saveItems();
  renderTeamView();
  // flash feedback on the equipped slot
  var slots = document.querySelectorAll('.tv-item-slot');
  if(slots[idx]){
    slots[idx].classList.add('just-equipped');
    setTimeout(function(){ slots[idx].classList.remove('just-equipped'); }, 600);
  }
  selectedItemData = null;
  selectedMemberIdx = null;
  document.querySelectorAll('.tv-item').forEach(function(i){ i.classList.remove('selected-item'); });
  initDragDrop();
}

function removeEquip(idx){
  delete equippedItems[team[idx].id];
  saveItems();
  renderTeamView();
}


function initDragDrop(){
  var draggedItem = null;

  // Make bag items draggable
  document.querySelectorAll('.tv-item').forEach(function(el){
    el.setAttribute('draggable','true');
    el.addEventListener('dragstart', function(e){
      draggedItem = JSON.parse(el.dataset.item);
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'copy';
    });
    el.addEventListener('dragend', function(){
      el.classList.remove('dragging');
    });
  });

  // Make member cards drop targets
  document.querySelectorAll('.tv-member').forEach(function(el, idx){
    el.addEventListener('dragover', function(e){
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      el.classList.add('drag-over');
    });
    el.addEventListener('dragleave', function(){
      el.classList.remove('drag-over');
    });
    el.addEventListener('drop', function(e){
      e.preventDefault();
      el.classList.remove('drag-over');
      if(!draggedItem) return;
      selectedItemData = draggedItem;
      equipItem(idx);
      draggedItem = null;
    });
  });
}

function renderTeamView(){
  var list = document.getElementById('tv-team-list');
  if(!list) return;
  list.innerHTML = '';
  if(!team.length){
    list.innerHTML = '<div class="tv-empty">SIN POKEMON EN EL EQUIPO</div>';
    return;
  }
  team.forEach(function(p, i){
    var item = equippedItems[p.id] || null;
    var pData = DB.find(function(d){ return d.id===p.id; }) || {};
    var types = pData.types || ['normal'];
    var c1 = TC[types[0]]||'#555', d1 = TCD[types[0]]||'#111';
    var c2 = types[1] ? TC[types[1]] : c1, d2 = types[1] ? TCD[types[1]] : d1;
    var bg = types[1]
      ? 'linear-gradient(160deg,'+d1+' 0%,'+c1+' 42%,'+c2+' 58%,'+d2+' 100%)'
      : 'linear-gradient(160deg,'+d1+','+c1+')';

    var member = document.createElement('div');
    member.className = 'tv-member';
    member.style.background = bg;


    var imgEl = document.createElement('img');
    imgEl.className = 'tv-sprite';
    imgEl.src = p.img;
    imgEl.alt = p.name;
    imgEl.onerror = function(){ this.style.opacity='0'; };

    var info = document.createElement('div');
    info.className = 'tv-info';
    var itemHtml = item
      ? '<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/'+item.name+'.png">'+item.label
      : '+ Equipar';
    info.innerHTML =
      '<div class="tv-name">'+p.name.replace(/-/g,' ')+'</div>'+
      '<div class="tv-item-slot'+(item?' has-item':'')+'" onclick="selectMember('+i+')">'+itemHtml+'</div>';

    member.appendChild(imgEl);
    member.appendChild(info);
    member.addEventListener('click', function(){ selectMember(i); });
    list.appendChild(member);
  });
}

// Offset team panel below sticky header
(function(){
  function adjustPanel(){
    var h = document.querySelector('header');
    var p = document.getElementById('team-panel');
    if(h && p) p.style.paddingTop = (h.offsetHeight + 10) + 'px';
  }
  adjustPanel();
  window.addEventListener('resize', adjustPanel);
})();

// Loading screen: 5s then fade out
document.body.style.overflow = 'hidden';
setTimeout(function(){
  var ls = document.getElementById('loading-screen');
  ls.classList.add('fade-out');
  document.body.style.overflow = '';
  setTimeout(function(){ ls.style.display = 'none'; }, 800);
}, 3000);