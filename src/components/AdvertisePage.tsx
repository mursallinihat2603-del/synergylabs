import {Link} from '@tanstack/react-router';
import {CreditCard, LockKeyhole, Megaphone} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {ExplorerNavigation} from '@/components/ExplorerNavigation';
import {useLanguage} from '@/components/LanguageProvider';

export function AdvertisePage() {
 const {t}=useLanguage();
 return <div className="tracker-page advertise-page">
  <header className="tracker-header"><Link to="/" className="tracker-brand">Synergy Labs</Link><ExplorerNavigation page="advertise"/></header>
  <main className="advertise-main">
   <span className="advertise-eyebrow"><Megaphone size={16}/>{t('For app creators')}</span>
   <h1>{t('Launch an ad for your app')}</h1>
   <p className="advertise-intro">{t('Introduce your app to people exploring Mars on Synergy Labs. Share what you built and give visitors a way to discover it.')}</p>
   <div className="advertise-columns">
    <section className="advertise-offer" aria-label={t('Advertising offer')}>
     <h2>{t('Your app on Synergy Labs')}</h2>
     <div className="advertise-price">€4.99 <span>{t('One-time payment')}</span></div>
     <p>{t('30 days of advertising')}</p>
     <ol><li>{t('Pay securely')}</li><li>{t('Add your app name, website and description')}</li><li>{t('Publish your advertisement')}</li></ol>
     <Button disabled variant="glow" size="lg" aria-describedby="advertise-payment-status"><CreditCard/>{t('Pay €4.99')}</Button>
     <p id="advertise-payment-status" role="status">{t('Payments are not open yet. A supported payment service must be connected before you can pay or publish.')}</p>
     <p>{t('Visitor numbers vary. No daily visitor count, clicks or results are guaranteed.')}</p>
    </section>
    <section className="advertise-details" aria-label={t('Your advertisement')}>
     <h2><LockKeyhole size={18}/>{t('Your advertisement')}</h2>
     <p>{t('These fields unlock after a confirmed payment. Nothing is collected or published yet.')}</p>
     <fieldset disabled className="review-form">
      <legend>{t('App details after payment')}</legend>
      <label><span>{t('App name')}</span><input maxLength={100}/></label>
      <label><span>{t('Website URL')}</span><input type="url" maxLength={500}/></label>
      <label><span>{t('What does your app do?')}</span><textarea rows={4} maxLength={1000}/></label>
      <Button disabled variant="map">{t('Publish advertisement')}</Button>
     </fieldset>
    </section>
   </div>
  </main>
 </div>;
}