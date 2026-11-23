'use client';

import {useEffect,useId,useRef,useState} from 'react';
import {
  foldPlace,
  franchiseCitySuggestions,
  franchiseStateSuggestions,
  isFranchiseCity,
  matchFranchiseState,
} from '@/lib/franchise-cities';

function StrictSuggestField({
  label,
  id,
  errorId,
  error,
  placeholder,
  value,
  onValue,
  getOptions,
  emptyMessage,
  disabled,
  className,
}:{
  label:string;
  id:string;
  errorId?:string;
  error?:string;
  placeholder:string;
  value:string;
  onValue:(value:string)=>void;
  getOptions:(query:string,browsing:boolean)=>string[];
  emptyMessage?:string;
  disabled?:boolean;
  className?:string;
}){
  const listId = useId();
  const fieldRef = useRef<HTMLLabelElement>(null);
  const [open,setOpen] = useState(false);
  const [browsing,setBrowsing] = useState(false);
  const [highlighted,setHighlighted] = useState(false);
  const [active,setActive] = useState(0);
  const [draft,setDraft] = useState(value);
  const options = getOptions(browsing?'':draft,browsing);
  const visible = !disabled&&open&&(options.length>0||Boolean(emptyMessage));

  useEffect(()=>{setDraft(value);},[value]);
  useEffect(()=>{setActive(0);},[draft,options.length,open]);
  useEffect(()=>{
    if(!visible)return;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({block:'nearest'});
  },[active,visible,listId]);
  useEffect(()=>{
    if(!open)return;
    function onPointerDown(event:PointerEvent){
      if(!fieldRef.current?.contains(event.target as Node)){
        setOpen(false);
        setDraft(value);
      }
    }
    document.addEventListener('pointerdown',onPointerDown);
    return ()=>document.removeEventListener('pointerdown',onPointerDown);
  },[open,value]);

  function choose(option:string){
    setDraft(option);
    onValue(option);
    setOpen(false);
  }

  function commitOrRevert(){
    const exact = options.find(option=>foldPlace(option)===foldPlace(draft));
    if(exact){
      choose(exact);
      return;
    }
    setDraft(value);
    setOpen(false);
  }

  function onKeyDown(event:React.KeyboardEvent<HTMLInputElement>){
    if(disabled)return;
    if(event.key==='ArrowDown'){
      event.preventDefault();
      setHighlighted(true);
      if(!open){setOpen(true);return;}
      setActive(index=>Math.min(index+1,Math.max(options.length-1,0)));
    }else if(event.key==='ArrowUp'){
      event.preventDefault();
      setHighlighted(true);
      setActive(index=>Math.max(index-1,0));
    }else if(event.key==='Escape'){
      setDraft(value);
      setOpen(false);
    }else if(event.key==='Enter'){
      event.preventDefault();
      if(open&&options[active]&&(!browsing||highlighted))choose(options[active]);
      else commitOrRevert();
    }else if(event.key==='Tab'){
      commitOrRevert();
    }
  }

  return <label className={className??'location-suggest'} ref={fieldRef}>{label}
    <span className="location-field">
      <input
        id={id}
        value={draft}
        readOnly={disabled}
        disabled={disabled}
        autoComplete="off"
        placeholder={placeholder}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={visible}
        aria-controls={listId}
        onChange={event=>{
          if(disabled)return;
          setBrowsing(false);
          setHighlighted(false);
          setDraft(event.target.value);
          setOpen(true);
        }}
        onFocus={()=>{
          if(disabled)return;
          setBrowsing(true);
          setHighlighted(false);
          setOpen(true);
        }}
        onPointerDown={()=>{
          if(disabled)return;
          setBrowsing(true);
          setHighlighted(false);
          setOpen(true);
        }}
        onBlur={commitOrRevert}
        onKeyDown={onKeyDown}
      />
      <ul className="location-menu" id={listId} role="listbox" hidden={!visible}>
        {options.map((option,index)=><li key={`${option}-${index}`} role="presentation">
          <button
            type="button"
            role="option"
            id={`${listId}-${index}`}
            aria-selected={index===active}
            className={index===active?'is-active':undefined}
            onMouseEnter={()=>{setHighlighted(true);setActive(index);}}
            onMouseDown={event=>event.preventDefault()}
            onClick={()=>choose(option)}
          >{option}</button>
        </li>)}
        {options.length===0&&emptyMessage?<li className="location-empty">{emptyMessage}</li>:null}
      </ul>
    </span>
    {errorId&&error?<p id={errorId} className="zf-errorMessage">{error}</p>:null}
  </label>;
}

export function FranchiseLocationFields({
  state,
  city,
  onState,
  onCity,
  stateId='estado-franquicia',
  cityId='ciudad',
  className,
}:{
  state:string;
  city:string;
  onState:(value:string)=>void;
  onCity:(value:string)=>void;
  stateId?:string;
  cityId?:string;
  className?:string;
}){
  const resolvedState = matchFranchiseState(state);
  function updateState(next:string){
    const previous = matchFranchiseState(state);
    const nextState = matchFranchiseState(next);
    onState(next);
    if(!previous||!nextState||previous===nextState)return;
    if(isFranchiseCity(previous,city))onCity('');
  }
  return <div className={className}>
    <StrictSuggestField
      label="Estado para abrir tu franquicia"
      id={stateId}
      placeholder="Elige un estado"
      value={state}
      onValue={updateState}
      getOptions={(query,browsing)=>franchiseStateSuggestions(browsing?'':query)}
      className="location-suggest scene-location"
    />
    <StrictSuggestField
      label="Ciudad para abrir tu franquicia"
      id={cityId}
      placeholder={resolvedState?'Elige una ciudad':'Elige primero un estado'}
      value={city}
      onValue={onCity}
      disabled={!resolvedState}
      getOptions={(query,browsing)=>franchiseCitySuggestions(resolvedState,browsing?'':query)}
      emptyMessage={resolvedState?undefined:'Elige un estado para ver las ciudades disponibles.'}
      className="location-suggest scene-location"
    />
  </div>;
}
