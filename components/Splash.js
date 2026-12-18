'use client';
import {useEffect,useState} from 'react';
export default function Splash({onDone}){
 const [step,setStep]=useState(0);
 useEffect(()=>{const a=setTimeout(()=>setStep(1),450),b=setTimeout(()=>setStep(2),1050),c=setTimeout(onDone,2200);return()=>[a,b,c].forEach(clearTimeout)},[onDone]);
 return <div className="my-brand-intro"><div className={'my-brand-word step-'+step}><span>MY</span><div className="my-brand-space"><div className="my-brand-cube"><span className="my-brand-front">CLO</span></div></div></div><p className={step===2?'shown':''}>YOUR STYLE. YOUR CLOSET.</p></div>
}