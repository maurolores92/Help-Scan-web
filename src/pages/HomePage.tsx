import React from 'react';
import { SECTION_IDS } from '../config/siteConfig';
import { HOME_FAQ } from '../content/faqContent';
import { AboutSection } from '../components/home/AboutSection';
import { ChannelStrip } from '../components/home/ChannelStrip';
import { HomeHero } from '../components/home/HomeHero';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { SolutionsSection } from '../components/home/SolutionsSection';
import { SupportSection } from '../components/home/SupportSection';
import { ContactSection } from '../components/contact/ContactSection';
import { PageShell } from '../components/layout/PageShell';
import { FaqSection } from '../components/ui/FaqSection';

/** Home (helpscan.com.ar): escaneo inteligente, las dos soluciones, nosotros y el formulario único. */
export const HomePage: React.FC = () => (
  <PageShell currentPage="home" contactHref={`#${SECTION_IDS.contact}`}>
    <HomeHero />
    <ChannelStrip />
    <HowItWorksSection />
    <SolutionsSection />
    <SupportSection />
    <AboutSection />
    <ContactSection />
    <FaqSection items={HOME_FAQ} />
  </PageShell>
);
