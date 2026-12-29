const DATA=[
{name:'Mount Fuji',country:'Japan',region:'Asia',height:3776,type:'Stratovolcano',last:'1707',fact:'Japan highest mountain and a sacred symbol; its last eruption was the Hoei eruption of 1707.'},
{name:'Mount Vesuvius',country:'Italy',region:'Europe',height:1281,type:'Stratovolcano',last:'1944',fact:'Its eruption in 79 CE buried the Roman cities of Pompeii and Herculaneum.'},
{name:'Krakatoa',country:'Indonesia',region:'Asia',height:813,type:'Caldera volcano',last:'1883',fact:'The 1883 eruption was one of the loudest sounds in recorded history and sent tsunamis across the Sunda Strait.'},
{name:'Mount St. Helens',country:'USA',region:'North America',height:2549,type:'Stratovolcano',last:'1980',fact:'The 1980 lateral blast removed the top of the mountain and reshaped the landscape for kilometres.'},
{name:'Eyjafjallajokull',country:'Iceland',region:'Europe',height:1651,type:'Stratovolcano',last:'2010',fact:'Its 2010 ash cloud closed much of European airspace for days.'},
{name:'Mauna Loa',country:'USA (Hawaii)',region:'North America',height:4169,type:'Shield volcano',last:'2022',fact:'One of the largest volcanoes on Earth by volume, with broad gentle slopes built by fluid lava flows.'},
{name:'Mount Kilimanjaro',country:'Tanzania',region:'Africa',height:5895,type:'Stratovolcano',last:'About 360,000 years ago',fact:'Africa highest peak, a dormant volcano famous for its shrinking summit glaciers.'},
{name:'Mount Etna',country:'Italy (Sicily)',region:'Europe',height:3357,type:'Stratovolcano',last:'Frequent in recent years',fact:'One of the most active volcanoes in the world, erupting regularly above the city of Catania.'},
{name:'Stromboli',country:'Italy',region:'Europe',height:924,type:'Stratovolcano',last:'Ongoing, frequent small eruptions',fact:'Known as the Lighthouse of the Mediterranean for its almost constant small explosions.'},
{name:'Popocatepetl',country:'Mexico',region:'North America',height:5426,type:'Stratovolcano',last:'Frequent in recent years',fact:'Mexico second-highest peak, watched closely because millions of people live nearby.'},
{name:'Mount Merapi',country:'Indonesia',region:'Asia',height:2930,type:'Stratovolcano',last:'Frequent in recent years',fact:'One of Indonesia most active volcanoes, known for dangerous pyroclastic flows.'},
{name:'Sakurajima',country:'Japan',region:'Asia',height:1117,type:'Stratovolcano',last:'Frequent in recent years',fact:'Sits across the bay from Kagoshima city and dusts it with ash many times a year.'},
{name:'Mount Bromo',country:'Indonesia',region:'Asia',height:2329,type:'Cinder cone',last:'2016',fact:'Rises from a vast sea of sand inside the Tengger caldera; a famous sunrise viewpoint.'},
{name:'Cotopaxi',country:'Ecuador',region:'South America',height:5897,type:'Stratovolcano',last:'2015',fact:'One of the highest active volcanoes in the world, with a near-perfect cone and a summit glacier.'},
{name:'Mount Rainier',country:'USA',region:'North America',height:4392,type:'Stratovolcano',last:'1894 (minor)',fact:'The most glaciated peak in the contiguous USA, towering over the Seattle area.'},
{name:'Taal Volcano',country:'Philippines',region:'Asia',height:311,type:'Caldera volcano',last:'2020',fact:'A volcano inside a lake on an island in a lake; its 2020 eruption forced mass evacuations.'}];
let selected=null;
function renderDetail(){const box=document.getElementById('detail');
 if(!selected){box.innerHTML='<p class="small">No volcano selected yet.</p>';return}
 const v=selected;
 box.innerHTML='<div class="item" style="align-items:flex-start"><div><b style="font-size:20px;color:#ff8a4d">'+v.name+'</b> '+
  '<span class="small">'+v.country+' &middot; '+v.region+'</span><br><span class="small">'+v.fact+'</span><br>'+
  '<span class="small">Type: '+v.type+' &middot; Last eruption: '+v.last+'</span></div>'+
  '<span style="text-align:right"><b style="font-size:22px">'+v.height.toLocaleString()+' m</b><br><span class="small">summit height</span></span></div>'}
function render(){const q=document.getElementById('q').value.toLowerCase(),
 region=document.getElementById('region').value,sort=document.getElementById('sort').value;
 let rows=DATA.filter(v=>(!region||v.region===region)&&
  (v.name+' '+v.country+' '+v.region+' '+v.type+' '+v.fact).toLowerCase().includes(q));
 if(sort==='height-desc')rows.sort((a,b)=>b.height-a.height);
 if(sort==='height-asc')rows.sort((a,b)=>a.height-b.height);
 if(sort==='name')rows.sort((a,b)=>a.name<b.name?-1:1);
 document.getElementById('count').textContent=rows.length+' of '+DATA.length+' volcanoes shown.';
 document.getElementById('list').innerHTML=rows.map(v=>'<button class="ghost" data-name="'+v.name+'" style="text-align:left;height:100%">'+
  '<b style="color:#ff8a4d;font-size:17px">'+v.name+'</b><br><span class="small">'+v.country+' &middot; '+v.height.toLocaleString()+' m</span><br>'+
  '<span class="small">'+v.type+' &middot; Last: '+v.last+'</span></button>').join('')
  ||'<p class="small">No volcano matches. Try another search.</p>';
 document.querySelectorAll('[data-name]').forEach(b=>b.onclick=()=>{
  selected=DATA.find(v=>v.name===b.dataset.name);renderDetail();
  document.getElementById('detail').scrollIntoView({behavior:'smooth',block:'nearest'})});
 renderDetail()}
document.getElementById('q').oninput=render;
document.getElementById('region').onchange=render;
document.getElementById('sort').onchange=render;
render();
