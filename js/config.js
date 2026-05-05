var equippedItems = {};
try{ equippedItems = JSON.parse(localStorage.getItem('pkdx-items')||'{}'); }catch(e){}
function saveItems(){ try{ localStorage.setItem('pkdx-items', JSON.stringify(equippedItems)); }catch(e){} }

var TC={normal:'#A8A878',fire:'#F08030',water:'#6890F0',electric:'#F8D030',grass:'#78C850',ice:'#98D8D8',fighting:'#C03028',poison:'#A040A0',ground:'#E0C068',flying:'#A890F0',psychic:'#F85888',bug:'#A8B820',rock:'#B8A038',ghost:'#705898',dragon:'#7038F8',dark:'#705848',steel:'#B8B8D0',fairy:'#EE99AC'};
var TCD={normal:'#484830',fire:'#6a2800',water:'#08186a',electric:'#5a4800',grass:'#205018',ice:'#187070',fighting:'#580808',poison:'#400060',ground:'#604010',flying:'#201868',psychic:'#800018',bug:'#384000',rock:'#403008',ghost:'#100820',dragon:'#060060',dark:'#060606',steel:'#181830',fairy:'#601028'};
var SC={hp:'#FF6B6B',attack:'#FF9B44',defense:'#FFD93D','special-attack':'#B05BFF','special-defense':'#5B8FFF',speed:'#00E5FF'};
var SL={hp:'HP',attack:'ATQ',defense:'DEF','special-attack':'SpATQ','special-defense':'SpDEF',speed:'VEL'};
var TYPES_ORDER=['all','normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','fairy'];
var TYPES_ES={all:'Todos',normal:'Normal',fire:'Fuego',water:'Agua',electric:'Eléctr.',grass:'Planta',ice:'Hielo',fighting:'Lucha',poison:'Veneno',ground:'Tierra',flying:'Volador',psychic:'Psíquico',bug:'Bicho',rock:'Roca',ghost:'Fantasma',dragon:'Dragón',fairy:'Hada'};


var team = [];
try { team = JSON.parse(localStorage.getItem('pkdx-team') || '[]'); } catch(e){ team=[]; }

function saveTeam(){ try{ localStorage.setItem('pkdx-team', JSON.stringify(team)); }catch(e){} }

function renderTeam(){
  var panel = document.getElementById('team-panel');
  // clear slots
  var slots = panel.querySelectorAll('.team-slot, .team-view-btn');
  slots.forEach(function(s){ s.remove(); });

  for(var i=0; i<6; i++){
    var slot = document.createElement('div');
    slot.className = 'team-slot';
    var member = team[i];
    if(member){
      slot.classList.add('filled');
      var img = document.createElement('img');
      img.src = member.img;
      img.alt = member.name;
      slot.appendChild(img);
      var badge = document.createElement('span');
      badge.className = 'remove-badge';
      badge.textContent = '×';
      slot.appendChild(badge);
      // Show equipped item in bottom-right corner
      var equipped = equippedItems[member.id];
      if(equipped){
        var itemBadge = document.createElement('img');
        itemBadge.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/' + equipped.name + '.png';
        itemBadge.style.cssText = 'position:absolute;bottom:3px;right:3px;width:36px;height:36px;image-rendering:pixelated;opacity:0.6;z-index:4;pointer-events:none;';
        slot.appendChild(itemBadge);
      }
      (function(idx){ slot.addEventListener('click', function(){ team.splice(idx,1); saveTeam(); renderTeam(); }); })(i);
    } else {
      var empty = document.createElement('div');
      empty.className = 'team-slot-empty';
      slot.appendChild(empty);
    }
    panel.appendChild(slot);
  }
  // MI EQUIPO button
  var tvBtn = document.createElement('button');
  tvBtn.className = 'team-view-btn';
  tvBtn.textContent = 'MI\nEQUIPO';
  tvBtn.addEventListener('click', openTeamView);
  panel.appendChild(tvBtn);
}

function addToTeam(p){
  if(team.length >= 6) return;
  if(team.find(function(m){ return m.id === p.id; })) return;
  team.push({id:p.id, name:p.name, img:p.img_anim||p.img});
  saveTeam();
  renderTeam();
}

renderTeam();