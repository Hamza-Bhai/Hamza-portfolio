// 'use client';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function FullStackPortfolio() {
	return (
		<main className="min-h-screen bg-gradient-to-b from-gray-950 to-black text-white">
			<Navbar />
			<HeroSection />
			<SkillsSection />
			<ExperienceSection />
			<CertificationsSection />
			<ProjectsSection />
			<ContactSection />
		</main>
	);
}
