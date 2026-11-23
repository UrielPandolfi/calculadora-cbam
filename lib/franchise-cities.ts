import catalog from './franchise-cities.json';

const byState = catalog as Record<string, string[]>;

export const franchiseStates = Object.keys(byState).sort((a,b)=>a.localeCompare(b,'es-MX'));

const citiesByState = Object.fromEntries(
  franchiseStates.map(state=>[state,[...byState[state]].sort((a,b)=>a.localeCompare(b,'es-MX'))]),
) as Record<string, string[]>;

export function foldPlace(value:string){
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
}

export function matchFranchiseState(value:string){
  const folded = foldPlace(value);
  if(!folded)return null;
  return franchiseStates.find(state=>foldPlace(state)===folded)??null;
}

export function franchiseStateSuggestions(query:string){
  const folded = foldPlace(query);
  if(!folded)return franchiseStates;
  return franchiseStates.filter(state=>foldPlace(state).includes(folded));
}

export function franchiseCitySuggestions(state:string|null,query:string){
  if(!state)return [];
  const places = citiesByState[state]??[];
  const folded = foldPlace(query);
  if(!folded)return places;
  return places.filter(place=>foldPlace(place).includes(folded));
}

export function isFranchiseCity(state:string|null,city:string){
  if(!state||!city)return false;
  const places = citiesByState[state]??[];
  const folded = foldPlace(city);
  return places.some(place=>foldPlace(place)===folded);
}
