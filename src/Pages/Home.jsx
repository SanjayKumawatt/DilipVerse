import React from 'react'
import HeroSection from '../Components/HeroSection'
import SolutionsSection from '../Components/SolutionsSection'
import AboutSection from '../Components/AboutSection'
import ServicesSection from '../Components/ServicesSection'
import TechnologiesSection from '../Components/TechnologiesSection'
import ContactSection from '../Components/ContactSection'

const Home = () => {
    return (
        <div>
            <HeroSection/>
            <SolutionsSection/>
            <AboutSection/>
            <ServicesSection/>
            <TechnologiesSection/>
            <ContactSection/>
        </div>
    )
}

export default Home