/* Frise commune (page d'accueil, piste e) : une entrée par lanceur, du premier au dernier vol (en service : pas de fin).
   Lu seulement par socle/data/timeline.js au moment de la construction (écrit data/timeline.json) ; pas chargé par la page. */
function TIMELINE(){
  return MISSIONS.map(function(m){
    return { id:m.id, name:m.name, short:(OBS_LANG === 'en' && EN_MISSIONS[m.id] && EN_MISSIONS[m.id].short) || m.short,
      start:m.first, end:m.last || null, src:m.refs[m.firstRef], endSrc:m.last ? m.refs[m.lastRef] : null,
      status:m.status === 'dev' ? 'dev' : null, agency:m.agency, targets:['space'], events:[] };
  });
}
