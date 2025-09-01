import FeatureSection from "../components/landing/FeatureSection";
import FooterSection from "../components/landing/FooterSection";
import HeroSection from "../components/landing/HeroSection";
import PricingSection from "../components/landing/PricingSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import CtaSection from "../components/landing/CtaSection";

const Landing=()=>{
    return(
        <div className="">
            <HeroSection/>

            <FeatureSection features={features}/>

            <PricingSection/>

            <TestimonialsSection/>

            <CtaSection/>

            <FooterSection/>
            
        </div>
    )
}

export default Landing;