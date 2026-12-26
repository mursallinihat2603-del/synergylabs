import {createFileRoute} from '@tanstack/react-router';
import {AdvertisePage} from '@/components/AdvertisePage';

export const Route=createFileRoute('/advertise')({
 staticData:{sitemap:true},
 head:()=>({
  links:[{rel:'canonical',href:'https://synergylabs.lovable.app/advertise'}],
  meta:[
   {title:'Advertise Your App | Synergy Labs'},
   {name:'description',content:'Discover the €4.99 app advertising offer on Synergy Labs. Secure payments and publishing are coming soon.'},
   {property:'og:title',content:'Advertise Your App | Synergy Labs'},
   {property:'og:description',content:'Introduce your app to the Synergy Labs Mars exploration community. Advertising payments are not open yet.'},
   {property:'og:type',content:'website'},
   {property:'og:url',content:'https://synergylabs.lovable.app/advertise'},
   {name:'twitter:card',content:'summary'},
  ],
 }),
 component:AdvertisePage,
});