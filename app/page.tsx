import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';

export default function FullStackPortfolio() {
	return (
		<div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-gray-950 to-black text-white selection:bg-blue-600 selection:text-white">
			<Navbar />
			<main>
				<HeroSection />
				<ServicesSection />
				<ProjectsSection />
				<ExperienceSection />
				<SkillsSection />
				<CertificationsSection />
				<ContactSection />
			</main>
			<footer className="border-t border-gray-900 bg-black/80 py-8 px-4 sm:px-6">
				<div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
					<div>
						© {new Date().getFullYear()} Hamza Pervaiz. All rights reserved.
					</div>
					<div className="flex items-center gap-6">
						<a
							href="https://github.com/Hamza-Bhai"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-gray-300 transition-colors"
						>
							GitHub
						</a>
						<a
							href="https://www.linkedin.com/in/hamzapervaiz-dev"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-gray-300 transition-colors"
						>
							LinkedIn
						</a>
						<a
							href="/Hamza-Resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-gray-300 transition-colors"
						>
							Resume PDF
						</a>
					</div>
				</div>
			</footer>
		</div>
	);
}
