import {useEffect,useState} from 'react';
import {Popover,PopoverContent,PopoverTrigger} from '@/components/ui/popover';
import {useLanguage} from '@/components/LanguageProvider';
import {marsTimeNow,JEZERO_LNG_EAST,GALE_LNG_EAST,type MarsTime} from '@/lib/mars-time';
import {Timer} from 'lucide-react';

export function MarsClock({logo}:{logo?:string}){
 const {t}=useLanguage();
 const [now,setNow]=useState<MarsTime|null>(null);
 useEffect(()=>{const tick=()=>setNow(marsTimeNow(Date.now()));tick();const timer=setInterval(tick,1000);return()=>clearInterval(timer);},[]);
 return <Popover>
  <PopoverTrigger asChild>
   <button className="mars-clock" title={t("Exact time on Mars right now")} aria-label={t("Exact time on Mars right now")}>
    {logo?<img className="mars-clock-logo" src={logo} alt=""/>:<Timer/>}
    <span className="mars-clock-time">{now?now.mtc:'--:--:--'}<small>MTC</small></span>
   </button>
  </PopoverTrigger>
  <PopoverContent className="mars-clock-popover" align="end">
   <div className="mars-clock-head">{logo&&<img className="mars-clock-logo-lg" src={logo} alt=""/>}<h3>{t("Exact time on Mars right now")}</h3></div>
   <dl className="mars-clock-grid">
    <div><dt>{t("Sol")}</dt><dd>{now?now.sol:'—'}</dd></div>
    <div><dt>{t("Mars Coordinated Time")}</dt><dd>{now?now.mtc:'—'} MTC</dd></div>
    <div><dt>{t("Local time at Jezero (Perseverance)")}</dt><dd>{now?now.lmst(JEZERO_LNG_EAST):'—'}</dd></div>
    <div><dt>{t("Local time at Gale (Curiosity)")}</dt><dd>{now?now.lmst(GALE_LNG_EAST):'—'}</dd></div>
   </dl>
   <small>{t("Based on Mars Sol Date; not a mission-specific clock.")}</small>
  </PopoverContent>
 </Popover>;
}
