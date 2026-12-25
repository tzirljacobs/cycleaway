import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import './index.css';

const bikes = [
  ['Road',13,'1576435728678-68d0fbf94e91','Light and fast on paved routes'],
  ['Mountain',17,'1535369643553-a33e0d1ac81d','Grippy tyres for woodland trails'],
  ['Electric',24,'1620802051782-725fa33db067','A little help on steep climbs'],
  ['Hybrid',15,'1485965120184-e220f721d03e','An easy ride around town'],
];
const hubs = ['Brighton','London','Bristol','Manchester'];
const key = 'cycleaway.demo.v1';
function day(offset) {
  const d = new Date();
  d.setDate(d.getDate()+offset);
  return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
function initial() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved?.today === day(0)) return saved;
  } catch { /* Storage disabled. Keep this visit in memory. */ }
  return {today:day(0), rider:'', trips:[], city:hubs[0], start:day(1), end:day(2), bike:null, helmet:false, screen:'browse'};
}
const primary = 'rounded-full bg-indigo-700 text-white font-semibold px-5 py-3 hover:bg-indigo-900 disabled:opacity-50';
const field = 'block border rounded-lg px-1 sm:px-3 py-2 w-full min-w-0 bg-white text-base mt-1';
const panel = 'max-w-lg mx-auto bg-white rounded-2xl shadow p-6 space-y-5';
function Demo(){
  const [state,setState]=useState(initial);
  const {rider,trips,city,start,end,bike,helmet,screen}=state;
  function update(changes){
    const next={...state,...changes};
    setState(next);
    try {sessionStorage.setItem(key,JSON.stringify(next));} catch { /* in-memory fallback */ }
    if(changes.screen) window.scrollTo(0,0);
  }
  const days=(Date.parse(end)-Date.parse(start))/86400000;
  const valid=start>=day(0) && days>0;
  const busy=name=>trips.some(t=>t.city===city && t.name===name && start<t.end && end>t.start);
  const selected=bikes.find(([name])=>name===bike);
  const total=days*((selected?.[1]||0)+(helmet?2:0));
  const browse=()=>update({screen:'browse',bike:null,helmet:false});
  return <div className="bg-slate-50 min-h-screen text-slate-900 pb-12">
    <header className="bg-white">
      <nav className="flex max-w-6xl mx-auto items-center justify-between flex-wrap gap-3 p-4 text-sm font-semibold">
        <button onClick={browse}><img className="h-14" src="/logo.png" alt="CycleAway home"/></button>
        <button onClick={browse}>Find bikes</button>
        <button onClick={()=>update({screen:'trips'})}>My bookings ({trips.length})</button>
        {rider ? <span>{rider}</span> : <button className="text-indigo-700" onClick={()=>update({screen:'signup',bike:null})}>Demo sign up</button>}
        <button className="rounded-full border-2 border-indigo-700 text-indigo-800 px-4 py-2 hover:bg-indigo-50" onClick={()=>{if(confirm('Clear this tab’s demo profile and bookings?')) {
          try {sessionStorage.removeItem(key);} catch { /* no storage */ }
          setState(initial());window.scrollTo(0,0);
        }}}><span aria-hidden="true">↻ </span><span>Reset Demo</span></button>
      </nav>
      <p className={screen === 'browse' ? "hidden sm:block text-center text-sm bg-indigo-100 text-indigo-950 p-3" : "text-center text-sm bg-indigo-100 text-indigo-950 p-3"}>Practice mode · Sample data in this tab only · No real reservations or charges</p>
    </header>
    {screen==='browse' ? <>
      <section className="bg-cover bg-center py-5 sm:py-12 px-3 sm:px-4" style={{backgroundImage:'linear-gradient(#10152a99,#10152aca),url(/Heroimage.jpg)'}}>
        <h1 className="text-center text-white text-2xl sm:text-4xl font-bold mb-3">Try the interactive demo</h1>
        <p className="sm:hidden text-center text-white text-sm mb-4">Book with sample data and reset anytime.<br/>No personal details or payment required.</p>
        <p className="hidden sm:block text-center text-white mb-7">Pick a bike, choose a fictional rider and try checkout with sample data.<br />Manage your bookings or reset anytime to start again.<br /><strong>No personal details or payment required.</strong></p>
        <div className="max-w-3xl mx-auto grid min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 bg-white rounded-2xl p-3 sm:p-5 text-sm font-semibold">
          <label className="col-span-full sm:col-span-1">Pick-up location<select className={field} value={city} onChange={e=>update({city:e.target.value})}>{hubs.map(h=><option key={h}>{h}</option>)}</select></label>
          <label className="min-w-0">Pick-up date<input className={field} type="date" min={day(0)} value={start} onChange={e=>update({start:e.target.value})}/></label>
          <label className="min-w-0">Return date<input className={field} type="date" min={start} value={end} onChange={e=>update({end:e.target.value})}/></label>
        </div>
      </section>
      <main className="max-w-6xl mx-auto px-4 sm:p-5">
        <h2 aria-live="polite" className="text-xl font-bold my-5">{valid ? city+' · '+days+(days===1?' day':' days') : 'Choose a future return date after pick-up.'}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bikes.map(([name,price,image,desc])=><article key={name} className="rounded-2xl overflow-hidden bg-white shadow-sm border">
            <img className="w-full h-36 sm:h-40 object-cover" src={'/demo-images/'+image+'.jpg'} alt={name+' bike'}/>
            <div className="p-4 space-y-3">
              <h3 className="text-lg font-semibold">{name} bike</h3>
              <p className="text-sm text-slate-600">{desc}</p>
              <p>£{price} / day</p>
              <button className={primary+' w-full'} disabled={!valid||busy(name)} onClick={()=>update({bike:name,helmet:false,screen:rider?'checkout':'signup'})}>{busy(name)?'Already booked':valid?'Book · £'+price*days:'Check dates'}</button>
            </div>
          </article>)}
        </div>
      </main>
    </> : <main className="p-4 mt-6">
      {screen==='signup' && <form className={panel} onSubmit={e=>{
        e.preventDefault();
        update({rider:e.target.elements.alias.value,screen:bike?'checkout':'browse'});
      }}>
        <h1 className="font-bold text-2xl">Create a demo profile</h1>
        <p>Choose a fictional rider. No email or password needed.</p>
        <label className="block">Rider<select className={field} name="alias"><option>Alex River</option><option>Sam Brooks</option><option>Jo Hill</option></select></label>
        <button className={primary}>Sign up for demo</button>
      </form>}
      {screen==='checkout' && <section className={panel}>
        <h1 className="font-bold text-2xl">Review your ride</h1>
        <p>{rider} · {city} · {bike} bike</p>
        <p>{start} → {end} · £{selected[1]} per day</p>
        <label className="block"><input type="checkbox" checked={helmet} onChange={e=>update({helmet:e.target.checked})}/> Add a helmet · £2 per day</label>
        <p className="font-semibold text-xl">Total £{total}</p>
        <p>Simulated payment. No card needed.</p>
        <button className={primary} disabled={!valid||busy(bike)} onClick={()=>update({trips:[{city,start,end,name:bike,helmet,total},...trips],screen:'trips',bike:null,helmet:false})}>Confirm demo booking</button>
      </section>}
      {screen==='trips' && <section className={panel}>
        <h1 className="font-bold text-2xl">My bookings</h1>
        {!trips.length && <p>No bookings yet. Choose a bike to try a rental.</p>}
        {trips.map((t,i)=><article className="border-t pt-3 space-y-2" key={i}>
          <p className="text-green-800 font-medium">Confirmed · Demo only</p>
          <p>{t.city} · {t.name} bike {t.helmet?' + helmet':''} · £{t.total}</p>
          <p>{t.start} → {t.end}</p>
          <button className="underline text-red-800" onClick={()=>update({trips:trips.filter((_,j)=>j!==i)})}>Cancel booking</button>
        </article>)}
      </section>}
      <button className="block mx-auto underline p-5" onClick={browse}>Back to bikes</button>
    </main>}
  </div>;
}
createRoot(document.getElementById('root')).render(<Demo/>);
