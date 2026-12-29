const lang=document.documentElement.lang==="es"?"es":document.documentElement.lang==="fr"?"fr":"en";
const busRoutes=[
{from:"SAL Airport",fromEs:"Aeropuerto SAL",to:"San Salvador",mode:"public",route:"138",time:"50–75 min",fare:"$0.60–$1",terminal:"Airport access road / San Salvador",terminalEs:"Vía de acceso del aeropuerto / San Salvador",note:"Walk to the public stop outside the arrivals complex. Confirm the San Salvador direction before boarding.",noteEs:"Camina hasta la parada pública fuera del complejo de llegadas. Confirma la dirección a San Salvador antes de subir."},
{from:"SAL Airport",fromEs:"Aeropuerto SAL",to:"El Tunco / El Zonte",mode:"shuttle",route:"Shared shuttle",routeEs:"Transporte compartido",time:"45–75 min",fare:"$15–$25",terminal:"Pre-booked airport pickup",terminalEs:"Recogida reservada en el aeropuerto",note:"Convenient with luggage or a late arrival. Reserve with a verified operator before flying.",noteEs:"Conveniente con equipaje o llegada tardía. Reserva con un operador verificado antes de volar."},
{from:"San Salvador",fromEs:"San Salvador",to:"La Libertad",mode:"public",route:"102 / 102A",time:"45–75 min",fare:"$0.60–$1.50",terminal:"Central San Salvador → La Libertad",terminalEs:"Centro de San Salvador → La Libertad",note:"Route 102 serves La Libertad; some 102A services continue toward the surf coast. Confirm the final destination.",noteEs:"La ruta 102 llega a La Libertad; algunos servicios 102A continúan hacia la costa. Confirma el destino final."},
{from:"La Libertad",fromEs:"La Libertad",to:"El Tunco / El Zonte",mode:"public",route:"192",time:"25–50 min",fare:"$0.50–$1.50",terminal:"Coastal highway westbound",terminalEs:"Carretera del Litoral hacia occidente",note:"Ask for your beach by name and tell the fare collector where you need to get off.",noteEs:"Pregunta por la playa y dile al cobrador dónde necesitas bajarte."},
{from:"San Salvador",fromEs:"San Salvador",to:"Santa Ana",mode:"public",route:"201",time:"1.5–2 h",fare:"$1.50–$2.50",terminal:"Terminal de Occidente",terminalEs:"Terminal de Occidente",note:"Direct and special services may differ in comfort, stops and fare.",noteEs:"Los servicios directos y especiales pueden variar en comodidad, paradas y tarifa."},
{from:"San Salvador",fromEs:"San Salvador",to:"Suchitoto",mode:"public",route:"129",time:"1.25–1.75 h",fare:"$1–$2",terminal:"Terminal de Oriente / confirm current stop",terminalEs:"Terminal de Oriente / confirma la parada actual",note:"Depart early and confirm the last return bus before exploring the town.",noteEs:"Sal temprano y confirma el último bus de regreso antes de recorrer el pueblo."},
{from:"San Salvador",fromEs:"San Salvador",to:"Ruta de las Flores",mode:"public",route:"205 + 249",time:"2.5–3 h",fare:"About $2",fareEs:"Aprox. $2",terminal:"Terminal de Occidente → Sonsonate transfer",terminalEs:"Terminal de Occidente → transbordo en Sonsonate",note:"Take 205 to Sonsonate, then 249 toward Juayúa, Apaneca and Ataco.",noteEs:"Toma la 205 a Sonsonate y luego la 249 hacia Juayúa, Apaneca y Ataco."},
{from:"Santa Ana",fromEs:"Santa Ana",to:"Ruta de las Flores",mode:"public",route:"210 + 249",time:"1.5–2.5 h",fare:"$1–$2",terminal:"Santa Ana → Ahuachapán transfer",terminalEs:"Santa Ana → transbordo en Ahuachapán",note:"Take 210 to Ahuachapán, then 249 toward Ataco, Apaneca and Juayúa.",noteEs:"Toma la 210 a Ahuachapán y luego la 249 hacia Ataco, Apaneca y Juayúa."},
{from:"San Salvador",fromEs:"San Salvador",to:"San Miguel",mode:"public",route:"301",time:"2.5–3 h",fare:"$3–$5",terminal:"Terminal de Oriente / Plaza Amanecer",terminalEs:"Terminal de Oriente / Plaza Amanecer",note:"Choose a direct or special service when available and verify the current boarding terminal.",noteEs:"Elige servicio directo o especial cuando esté disponible y confirma la terminal actual."},
{"from":"San Salvador","fromEs":"San Salvador","to":"Alegría","mode":"public","route":"303-A","time":"Confirm schedule","timeEs":"Confirmar horario","timeFr":"Horaire à confirmer","fare":"Confirm fare","fareEs":"Confirmar tarifa","fareFr":"Tarif à confirmer","terminal":"Terminal de Oriente, San Salvador — via Berlín, Usulután","terminalEs":"Terminal de Oriente, San Salvador — vía Berlín, Usulután","keywords":"AB303A0US 303A Berlin Alegria Usulutan","twoWay":true,"note":"Runs in both directions between San Salvador and Alegría via Berlín. In Alegría, confirm the exact departure point and return schedule locally.","noteEs":"Circula en ambos sentidos entre San Salvador y Alegría vía Berlín. En Alegría, confirma localmente el punto exacto de salida y el horario de regreso.","noteFr":"Circule dans les deux sens entre San Salvador et Alegría en passant par Berlín. À Alegría, confirmez sur place le point de départ exact et l’horaire de retour.","source":"https://bus.sv/ruta/AB303A0US"},
{from:"San Miguel",fromEs:"San Miguel",to:"El Cuco",mode:"public",route:"320",time:"1–1.5 h",fare:"About $1–$2",fareEs:"Aprox. $1–$2",terminal:"San Miguel bus terminal",terminalEs:"Terminal de buses de San Miguel",note:"Services are commonly reported about every 30 minutes during the day; verify the last departure.",noteEs:"Se reportan salidas aproximadamente cada 30 minutos durante el día; confirma la última salida."},
{from:"San Miguel",fromEs:"San Miguel",to:"La Unión",mode:"public",route:"324",time:"1–1.5 h",fare:"$1.50–$3",terminal:"San Miguel eastern terminal",terminalEs:"Terminal oriental de San Miguel",note:"Confirm the route number and whether the service enters central La Unión.",noteEs:"Confirma el número de ruta y si el servicio entra al centro de La Unión."},
{from:"San Salvador",fromEs:"San Salvador",to:"El Tunco / Santa Ana / Suchitoto",mode:"shuttle",route:"Shared shuttle",routeEs:"Transporte compartido",time:"45 min–1.5 h",fare:"$15–$30",terminal:"Hotel or agreed pickup point",terminalEs:"Hotel o punto de recogida acordado",note:"Best for travelers who prefer reserved seats, direct pickup and space for luggage.",noteEs:"Ideal para viajeros que prefieren asiento reservado, recogida directa y espacio para equipaje."}
];
const boardingPoints={
"138":{board:"Public bus stop for Route 138 outside SAL Airport",boardEs:"Parada pública de la Ruta 138 fuera del Aeropuerto SAL",query:"Parada Ruta 138 Aeropuerto Internacional de El Salvador"},
"Shared shuttle":{board:"Pre-arranged pickup in the airport arrivals area or at your hotel",boardEs:"Recogida previamente acordada en llegadas del aeropuerto o en tu hotel",query:"Aeropuerto Internacional de El Salvador Llegadas"},
"102 / 102A":{board:"Route 102/102A stop, 17 Avenida Sur near Cementerio Los Ilustres",boardEs:"Parada Ruta 102/102A, 17 Avenida Sur cerca del Cementerio Los Ilustres",query:"17 Avenida Sur Cementerio Los Ilustres San Salvador"},
"192":{board:"Coastal bus boarding area in La Libertad",boardEs:"Zona de abordaje de buses costeros en La Libertad",query:"Terminal de Buses Puerto de La Libertad"},
"201":{board:"Terminal de Occidente, San Salvador",boardEs:"Terminal de Occidente, San Salvador",query:"Terminal de Occidente San Salvador"},
"129":{board:"Terminal de Oriente (Plaza Amanecer)",boardEs:"Terminal de Oriente (Plaza Amanecer)",query:"Terminal de Oriente Plaza Amanecer Soyapango"},
"205 + 249":{board:"Terminal de Occidente — board Route 205",boardEs:"Terminal de Occidente — aborda la Ruta 205",query:"Terminal de Occidente San Salvador",transfer:"Terminal Sedas, Sonsonate — transfer to Route 249",transferEs:"Terminal Sedas, Sonsonate — transborda a la Ruta 249",transferQuery:"Terminal Sedas Sonsonate"},
"210 + 249":{board:"Terminal Municipal Francisco Lara Pineda, Santa Ana — board Route 210",boardEs:"Terminal Municipal Francisco Lara Pineda, Santa Ana — aborda la Ruta 210",query:"Terminal Municipal Francisco Lara Pineda Santa Ana El Salvador",transfer:"Route 249 roadside stop toward Ataco, near ISSS Ahuachapán",transferEs:"Parada de la Ruta 249 hacia Ataco, cerca del ISSS Ahuachapán",transferQuery:"ISSS Ahuachapan carretera hacia Concepcion de Ataco"},
"301":{board:"Terminal de Oriente (Plaza Amanecer) — Route 301 platforms",boardEs:"Terminal de Oriente (Plaza Amanecer) — plataformas de la Ruta 301",query:"Terminal de Oriente Plaza Amanecer Soyapango"},
"303-A":{board:"Terminal de Oriente, San Salvador — confirm Route 303-A departure",boardEs:"Terminal de Oriente, San Salvador — confirma la salida de la ruta 303-A",boardFr:"Terminal de Oriente, San Salvador — confirmez le départ de la ligne 303-A",query:"Terminal de Oriente San Salvador"},
"320":{board:"San Miguel bus terminal — ask for Route 320 to El Cuco",boardEs:"Terminal de buses de San Miguel — pregunta por la Ruta 320 a El Cuco",query:"Terminal de Buses San Miguel El Salvador"},
"324":{board:"San Miguel bus terminal — ask for Route 324 to La Unión",boardEs:"Terminal de buses de San Miguel — pregunta por la Ruta 324 a La Unión",query:"Terminal de Buses San Miguel El Salvador"}
};
function busModeLabel(mode){return mode==="public"?(lang==="es"?"Bus público":lang==="fr"?"Autobus public":"Public bus"):(lang==="es"?"Transporte turístico":lang==="fr"?"Navette touristique":"Tourist shuttle")}
function busLocalized(obj,key){return lang==="es"?(obj[key+"Es"]||obj[key]):lang==="fr"?(obj[key+"Fr"]||obj[key]):obj[key]}
function busNormalize(value){return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function busMapUrl(query){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query+", El Salvador")}
function boardingLinks(route){
 const point=boardingPoints[route.route];if(!point)return "";
 const boardLabel=lang==="es"?"Dónde abordar":lang==="fr"?"Où monter":"Where to board",transferLabel=lang==="es"?"Dónde transbordar":lang==="fr"?"Où changer de bus":"Where to transfer";
 const mapLabel=lang==="es"?"ABRIR MAPA":lang==="fr"?"OUVRIR LA CARTE":"OPEN MAP";
 let output='<div class="boarding-point"><span>'+boardLabel+'</span><a href="'+busMapUrl(point.query)+'" target="_blank" rel="noopener">📍 '+busLocalized(point,"board")+' <b>'+mapLabel+' ↗</b></a></div>';
 if(point.transfer)output+='<div class="boarding-point transfer-point"><span>'+transferLabel+'</span><a href="'+busMapUrl(point.transferQuery)+'" target="_blank" rel="noopener">🔄 '+busLocalized(point,"transfer")+' <b>'+mapLabel+' ↗</b></a></div>';
 return output;
}
function renderBus(){
 const box=document.getElementById("busResults");if(!box)return;
 const q=busNormalize(document.getElementById("busSearch").value.trim()),mode=document.getElementById("busMode").value;
 const list=busRoutes.filter(r=>(mode==="all"||r.mode===mode)&&(!q||busNormalize([r.from,r.fromEs,r.to,r.route,r.terminal,r.terminalEs,r.keywords].join(" ")).includes(q)));
 box.innerHTML=list.map(r=>'<article class="bus-route"><div class="bus-route-top"><span class="mode '+r.mode+'">'+busModeLabel(r.mode)+'</span><strong>'+r.route.replace("Shared shuttle",lang==="es"?(r.routeEs||r.route):r.route)+'</strong></div><h3><a class="place-map-link" href="'+busMapUrl(lang==="es"?r.fromEs:r.from)+'" target="_blank" rel="noopener" title="'+(lang==="es"?"Abrir origen en Google Maps":lang==="fr"?"Ouvrir le départ dans Google Maps":"Open origin in Google Maps")+'">'+(lang==="es"?r.fromEs:r.from)+' <em>↗</em></a> <span>'+(r.twoWay?'↔':'→')+'</span> <a class="place-map-link" href="'+busMapUrl(r.to)+'" target="_blank" rel="noopener" title="'+(lang==="es"?"Abrir destino en Google Maps":lang==="fr"?"Ouvrir la destination dans Google Maps":"Open destination in Google Maps")+'">'+r.to+' <em>↗</em></a></h3><div class="route-facts"><span>⏱️ <b>'+busLocalized(r,'time')+'</b></span><span>💵 <b>'+busLocalized(r,'fare')+'</b></span></div>'+boardingLinks(r)+'<p>'+busLocalized(r,'note')+'</p>'+(r.source?'<p><a href="'+r.source+'" target="_blank" rel="noopener">'+(lang==='es'?'Fuente: bus.sv':lang==='fr'?'Source : bus.sv':'Source: bus.sv')+' ↗</a></p>':'')+'</article>').join("")||'<p class="bus-empty">'+(lang==="es"?"No hay conexiones destacadas. Consulta el directorio nacional abajo.":lang==="fr"?"Aucune liaison populaire. Consultez le répertoire national ci-dessous.":"No featured connections match. Check the nationwide directory below.")+'</p>';
}


const busSearch=document.getElementById("busSearch"),busMode=document.getElementById("busMode");
if(busSearch)busSearch.oninput=renderBus;
if(busMode)busMode.onchange=renderBus;
renderBus();


/* Nationwide route index. The source provides route identifiers and itineraries, not verified live schedules or fares. */
const directoryLabels={
 en:{browse:"Browse all bus and microbus routes",heading:"Nationwide bus directory",intro:"Search by route number, town or neighborhood across all 14 departments.",search:"Search route, town or neighborhood",department:"Department",allDepartments:"All departments",vehicle:"Vehicle",allVehicles:"All vehicles",bus:"Bus",micro:"Microbus",round:"Both directions",exclusive:"Exclusive service",source:"View department source",route:"Route",prev:"Previous",next:"Next",none:"No directory routes match your search.",loading:"Loading the national route directory…",error:"The directory could not load. Browse the source directly.",disclaimer:"Reference listings from bus.sv. Confirm the current boarding point, fare, schedule and service locally. Not live transit data.",count:"matching listings",featured:"No featured connections match. Check the nationwide directory below.",shuttle:"The nationwide directory lists public buses and microbuses only. Choose All transport or Public bus above."},
 es:{browse:"Ver todas las rutas de buses y microbuses",heading:"Directorio nacional de buses",intro:"Busca por número de ruta, municipio o colonia en los 14 departamentos.",search:"Buscar ruta, municipio o colonia",department:"Departamento",allDepartments:"Todos los departamentos",vehicle:"Vehículo",allVehicles:"Todos los vehículos",bus:"Bus",micro:"Microbús",round:"Ida y vuelta",exclusive:"Servicio exclusivo",source:"Ver fuente del departamento",route:"Ruta",prev:"Anterior",next:"Siguiente",none:"No hay rutas que coincidan con tu búsqueda.",loading:"Cargando el directorio nacional…",error:"No se pudo cargar el directorio. Consulta la fuente directamente.",disclaimer:"Datos de referencia de bus.sv. Confirma el punto de abordaje, tarifa, horario y servicio actual antes de viajar. No son datos en tiempo real.",count:"resultados",featured:"No hay conexiones destacadas que coincidan. Consulta el directorio nacional abajo.",shuttle:"El directorio nacional solo incluye buses y microbuses públicos. Selecciona Todo transporte o Bus público arriba."},
 fr:{browse:"Voir toutes les lignes de bus et minibus",heading:"Répertoire national des bus",intro:"Recherchez par numéro de ligne, ville ou quartier dans les 14 départements.",search:"Rechercher une ligne, une ville ou un quartier",department:"Département",allDepartments:"Tous les départements",vehicle:"Véhicule",allVehicles:"Tous les véhicules",bus:"Autobus",micro:"Minibus",round:"Dans les deux sens",exclusive:"Service exclusif",source:"Voir la source du département",route:"Ligne",prev:"Précédent",next:"Suivant",none:"Aucun itinéraire ne correspond à votre recherche.",loading:"Chargement du répertoire national…",error:"Le répertoire n’a pas pu être chargé. Consultez directement la source.",disclaimer:"Données indicatives de bus.sv. Confirmez sur place le point d’embarquement, le tarif, les horaires et le service. Il ne s’agit pas de données en temps réel.",count:"résultats",featured:"Aucune liaison populaire ne correspond. Consultez le répertoire national ci-dessous.",shuttle:"Le répertoire national ne contient que des bus et minibus publics. Sélectionnez Tous les transports ou Autobus public ci-dessus."}
};
const dirT=directoryLabels[lang];
const dirPageSize=24;
function dirEscape(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function dirCompact(value){return busNormalize(value).replace(/[^a-z0-9]/g,"");}
function directoryEntries(data){return data.departments.flatMap(d=>d.rows.map(row=>({dept:d.code,department:d.name,number:row[0],vehicle:row[1],itinerary:row[2],round:row[3],exclusive:row[4]})));}
function directoryFilter(entries,query,department,vehicle){
 const q=busNormalize(query.trim()), tokens=q.split(/\s+/).filter(Boolean), routeQuery=/^\d+[a-z0-9\s-]*$/i.test(q)&&tokens.length<=3;
 return entries.filter(r=>{
  if(department!=="all"&&r.dept!==department)return false;
  if(vehicle!=="all"&&r.vehicle!==vehicle)return false;
  if(!q)return true;
  const number=dirCompact(r.number);
  const normalizedNumber=busNormalize(r.number);
  if(routeQuery){
   const compact=dirCompact(q);
   return number===compact||normalizedNumber===q||normalizedNumber.startsWith(q+" ")||normalizedNumber.startsWith(q+"-")||(number.startsWith(compact)&&/^[a-z]/.test(number.slice(compact.length)));
  }
  const hay=busNormalize([r.number,r.department,r.itinerary,r.vehicle==="B"?"bus autobus":"microbus minibus"].join(" "));
  return tokens.every(t=>hay.includes(t));
 });
}
function startNationalDirectory(){
 const featured=document.getElementById("busResults"), mainSearch=document.getElementById("busSearch"), mainMode=document.getElementById("busMode");
 if(!featured||!mainSearch||!mainMode)return;
 const section=document.createElement("section");
 section.id="national-bus-directory";
 section.setAttribute("aria-labelledby","national-bus-heading");
 section.style.cssText="margin:30px 0;padding:22px;border:1px solid var(--line);border-radius:18px;background:white;scroll-margin-top:100px;";
 section.innerHTML='<style>#national-bus-directory .national-controls{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px;margin:16px 0}#national-bus-directory .national-controls label{display:grid;gap:5px;font-weight:650;font-size:13px;min-width:0}#national-bus-directory .national-controls input,#national-bus-directory .national-controls select{width:100%;min-width:0;border:1px solid var(--line);border-radius:10px;background:white;padding:11px;font:inherit;color:var(--ink)}#national-bus-directory .national-row{display:grid;grid-template-columns:115px minmax(0,1fr);gap:12px;padding:15px 0;border-bottom:1px solid var(--line)}#national-bus-directory .national-row strong{color:var(--blue);font-size:17px}#national-bus-directory .national-meta{font-size:12px;color:var(--muted);margin:4px 0}#national-bus-directory .national-row a{font-size:12px;color:var(--blue);font-weight:650}#national-bus-directory .national-pager{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-top:15px}#national-bus-directory .national-pager button{border:1px solid var(--line);background:white;color:var(--blue);border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer}#national-bus-directory .national-pager button:disabled{opacity:.45;cursor:default}@media(max-width:650px){#national-bus-directory{padding:15px!important}#national-bus-directory .national-controls{grid-template-columns:1fr}#national-bus-directory .national-row{grid-template-columns:88px minmax(0,1fr);gap:9px}}</style>'+
 '<h2 id="national-bus-heading">'+dirT.heading+'</h2><p>'+dirT.intro+'</p>'+
 '<div class="national-controls"><label>'+dirT.search+'<input type="search" id="nationalBusSearch" placeholder="'+dirT.search+'"></label><label>'+dirT.department+'<select id="nationalBusDepartment"><option value="all">'+dirT.allDepartments+'</option></select></label><label>'+dirT.vehicle+'<select id="nationalBusVehicle"><option value="all">'+dirT.allVehicles+'</option><option value="B">'+dirT.bus+'</option><option value="M">'+dirT.micro+'</option></select></label></div>'+
 '<p id="nationalBusStatus" class="national-meta" role="status" aria-live="polite">'+dirT.loading+'</p><div id="nationalBusResults"></div><div class="national-pager"><button type="button" id="nationalBusPrev" disabled>'+dirT.prev+'</button><span id="nationalBusPage"></span><button type="button" id="nationalBusNext" disabled>'+dirT.next+'</button></div>'+
 '<p class="bus-disclaimer" style="margin-top:18px">'+dirT.disclaimer+' <a href="https://bus.sv/el-salvador-departamento.html" target="_blank" rel="noopener">bus.sv ↗</a></p>';
 featured.after(section);
 featured.insertAdjacentHTML("beforebegin",'<p style="margin:0 0 14px"><a href="#national-bus-directory" class="outline">'+dirT.browse+' ↓</a></p>');
 const search=document.getElementById("nationalBusSearch"),dept=document.getElementById("nationalBusDepartment"),vehicle=document.getElementById("nationalBusVehicle"),status=document.getElementById("nationalBusStatus"),results=document.getElementById("nationalBusResults"),prev=document.getElementById("nationalBusPrev"),next=document.getElementById("nationalBusNext"),pageLabel=document.getElementById("nationalBusPage");
 let entries=[],page=0,ready=false,failed=false;
 function renderDirectory(){
  if(!ready){if(failed)status.textContent=dirT.error;return;}
  if(mainMode.value==="shuttle"){status.textContent=dirT.shuttle;results.innerHTML="";pageLabel.textContent="";prev.disabled=next.disabled=true;return;}
  const matches=directoryFilter(entries,search.value,dept.value,vehicle.value),pages=Math.max(1,Math.ceil(matches.length/dirPageSize));
  page=Math.min(Math.max(0,page),pages-1);
  status.textContent=matches.length.toLocaleString(lang)+" / "+entries.length.toLocaleString(lang)+" "+dirT.count;
  results.innerHTML=matches.slice(page*dirPageSize,(page+1)*dirPageSize).map(r=>{
   const href=r.number==="303-A"&&r.dept==="us"?"https://bus.sv/ruta/AB303A0US":"https://bus.sv/rutas/departamento/"+encodeURIComponent(r.dept);
   return '<article class="national-row"><div><strong>'+dirT.route+' '+dirEscape(r.number)+'</strong><div class="national-meta">'+(r.vehicle==="B"?dirT.bus:dirT.micro)+'</div></div><div><b>'+dirEscape(r.itinerary)+'</b><div class="national-meta">'+dirEscape(r.department)+(r.round?' · '+dirT.round:'')+(r.exclusive?' · '+dirT.exclusive:'')+'</div><a href="'+href+'" target="_blank" rel="noopener">'+dirT.source+' ↗</a></div></article>';
  }).join("")||'<p>'+dirT.none+'</p>';
  pageLabel.textContent=(page+1)+" / "+pages;prev.disabled=page===0;next.disabled=page>=pages-1;
 }
 mainSearch.addEventListener("input",()=>{search.value=mainSearch.value;page=0;renderDirectory();});
 search.addEventListener("input",()=>{mainSearch.value=search.value;renderBus();page=0;renderDirectory();});
 mainMode.addEventListener("change",()=>{page=0;renderDirectory();});
 dept.addEventListener("change",()=>{page=0;renderDirectory();});
 vehicle.addEventListener("change",()=>{page=0;renderDirectory();});
 prev.addEventListener("click",()=>{page--;renderDirectory();status.scrollIntoView({block:"nearest"});});
 next.addEventListener("click",()=>{page++;renderDirectory();status.scrollIntoView({block:"nearest"});});
 search.value=mainSearch.value;
 fetch("/bus-directory.json").then(response=>{if(!response.ok)throw new Error("directory unavailable");return response.json();}).then(data=>{
  entries=directoryEntries(data);
  data.departments.forEach(d=>{const option=document.createElement("option");option.value=d.code;option.textContent=d.name+" ("+d.rows.length+")";dept.append(option);});
  ready=true;renderDirectory();
 }).catch(()=>{failed=true;renderDirectory();});
}
startNationalDirectory();
