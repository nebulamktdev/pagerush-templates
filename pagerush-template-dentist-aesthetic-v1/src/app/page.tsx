import { Hero } from "@/components/sections/hero";
import { WhyChoose } from "@/components/sections/why-choose";
import { SocialProof } from "@/components/sections/social-proof";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import pageData from "@/data/page.json";

export default function Home() {
  return (
    <>
      <Hero
        brand={pageData.brand}
        nav={pageData.nav}
        hero={pageData.hero}
        contact={pageData.contact}
      />
      <WhyChoose
        data={pageData.whyChoose}
        contact={pageData.contact}
      />
      <SocialProof
        data={pageData.socialProof}
        contact={pageData.contact}
      />
      <Faq
        data={pageData.faq}
        contact={pageData.contact}
      />
      <FinalCta
        data={pageData.finalCta}
        contact={pageData.contact}
      />
      <Footer
        data={pageData.footer}
        contact={pageData.contact}
        logoText={pageData.brand.logoText}
        logoSub={pageData.brand.logoSub}
      />
      <ThemeSwitcher />
    </>
  );
}
