
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Image from 'next/image';

const translations = {
  en: {
    heroTitle: "Regulatory sandbox to integrate a digitalized construction industry into the grid",
    heroTagline: "A digitalized, electrified, and resource-efficient construction industry integrated into and supporting the electricity grid.",
    learnMore: "Learn More",
    aboutTitle: "About REGULA",
    aboutText: `<verbatim>
    The REGULA project aims to establish a long-term, large-scale collaboration project with a regulatory sandbox where industry actors can test and develop innovations for digitalization and electrification, including policy experiments in the electricity market sector. The goal is to identify scalable and sustainable solutions that meet the construction and energy industries' needs for stable energy supply and new grid services. The major urban development project at Årstafältet will serve as a testbed to trial and validate up to 10 concepts aimed at transforming the construction industry into a prosumer within the electricity market.
    </verbatim>`,
    approachTitle: "Our Approach",
    partnersTitle: "Partners & Funders",
    outcomesTitle: "Targeted Outcomes",
    outcomesText: `<verbatim>
    • Developed a plan for implementing the regulatory sandbox with resources from the Swedish Energy Markets Inspectorate's (Ei's) Innovation Center and Vinnova's national contact point for regulatory sandboxes.

    • Refined, expanded, analyzed, ranked, and anchored possible measures at Årstafältet and nodes in Stockholm in line with the vision.

    • Engaged all relevant actors to implement an appropriate selection of measures within the time and budget constraints for one or more collaborative projects.

    • Summarized all of this into a plan for a 6-year, 600 million SEK, 45% co-financed collaborative project with tools for system-transforming initiatives.
    </verbatim>`,
    contactTitle: "Get Involved",
    name: "Name",
    email: "Email",
    message: "Message",
    submit: "Submit",
    languageToggle: "Svenska"
  },
  sv: {
    heroTitle: "Regulatorisk sandlåda för att integrera en digitaliserad byggindustri i elnätet",
    heroTagline: "En digitaliserad, elektrifierad och resurseffektiv byggindustri integrerad i och stödjande elnätet.",
    learnMore: "Läs mer",
    aboutTitle: "Om REGULA",
    aboutText: `<verbatim>
    REGULA-projektet syftar till att etablera ett långsiktigt, storskaligt samarbetsprojekt med en regulatorisk sandlåda där industrin kan testa och utveckla innovationer för digitalisering och elektrifiering, inklusive policyexperiment inom elmarknadssektorn. Målet är att identifiera skalbara och hållbara lösningar som möter bygg- och energibranschens behov av stabil energiförsörjning och nya nättjänster. Det stora stadsutvecklingsprojektet vid Årstafältet kommer att tjäna som testbädd för att prova och validera upp till 10 koncept som syftar till att omvandla byggbranschen till en prosument inom elmarknaden.
    </verbatim>`,
    approachTitle: "Vårt tillvägagångssätt",
    partnersTitle: "Partners och Finansiärer",
    outcomesTitle: "Mål och Resultat",
    outcomesText: `<verbatim>
    • Utvecklat en plan för att implementera den regulatoriska sandlådan med resurser från Energimarknadsinspektionens Innovationscenter och Vinnovas nationella kontaktpunkt.

    • Fördjupat, utvecklat och analyserat möjliga åtgärder vid Årstafältet och andra noder i Stockholm i linje med visionen.

    • Engagerat relevanta aktörer för att genomföra ett lämpligt urval av åtgärder inom givna tids- och budgetramar.

    • Sammanställt allt i en plan för ett 6-årigt, 600 miljoner SEK, 45% samfinansierat samarbetsprojekt.
    </verbatim>`,
    contactTitle: "Delta",
    name: "Namn",
    email: "E-post",
    message: "Meddelande",
    submit: "Skicka",
    languageToggle: "English"
  }
};

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted");
  };

  return (
    <main className="flex flex-col items-center text-center px-4 md:px-24">
      <Button onClick={() => setLang(lang === 'en' ? 'sv' : 'en')} className="absolute top-4 right-4 z-10">
        {t.languageToggle}
      </Button>

      <section className="w-full h-screen bg-cover bg-center flex flex-col justify-center items-center text-white" style={{ backgroundImage: "url('/arstafaltet-hero.jpg')", backgroundBlendMode: 'overlay', backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <h1 className="text-4xl md:text-6xl font-bold">{t.heroTitle}</h1>
        <p className="mt-4 text-xl md:text-2xl max-w-2xl">{t.heroTagline}</p>
        <Button className="mt-8">{t.learnMore}</Button>
      </section>

      <section className="py-16 max-w-5xl">
        <h2 className="text-3xl font-bold mb-4">{t.aboutTitle}</h2>
        <div className="text-lg" dangerouslySetInnerHTML={{ __html: t.aboutText }} />
      </section>

      <section className="py-16 bg-gray-100 w-full">
        <h2 className="text-3xl font-bold mb-8">{t.approachTitle}</h2>
        <div className="flex overflow-x-auto space-x-4 pb-4">
          {[...Array(10).keys()].map((_, idx) => (
            <Card key={idx} className="min-w-[300px] max-w-xs">
              <CardContent className="p-4">
                <h3 className="text-xl font-semibold">Concept {idx + 1}</h3>
                <p className="text-sm mt-2">[...]</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white w-full text-center">
        <h2 className="text-3xl font-bold mb-8">{t.partnersTitle}</h2>
        <div className="flex flex-wrap justify-center gap-8 items-center">
          {["kth-logo.png", "stockholms-logo.png", "ellevio-logo.png", "atlascopco-logo.png"].map((logo) => (
            <Image key={logo} src={`/${logo}`} alt={logo} width={150} height={80} />
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-100 w-full">
        <h2 className="text-3xl font-bold mb-4">{t.outcomesTitle}</h2>
        <div className="text-lg max-w-4xl" dangerouslySetInnerHTML={{ __html: t.outcomesText }} />
      </section>

      <section className="py-16 max-w-2xl w-full">
        <h2 className="text-3xl font-bold mb-6">{t.contactTitle}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input type="text" name="name" placeholder={t.name} onChange={handleChange} required />
          <Input type="email" name="email" placeholder={t.email} onChange={handleChange} required />
          <Textarea name="message" placeholder={t.message} rows={4} onChange={handleChange} required />
          <Button type="submit">{t.submit}</Button>
        </form>
      </section>
    </main>
  );
}
