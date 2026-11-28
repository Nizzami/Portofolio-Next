import "./globals.css";
import { Poppins, Jost } from "next/font/google";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import { Analytics } from "@vercel/analytics/react";
import Chat from "@/components/Chat";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-poppins",
});

const jost = Jost({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-jost",
});

export const metadata = {
	metadataBase: new URL("https://nizam.my.id"),
	title: "Nizam | Portofolio",

	description:
		"Nizam, Product-Minded Software Engineer specializing in Next.js, Spring Boot, and AI Solutions. Founder & CTO of Intervyou.",

	author: "Nizzami Ramdhan Arraudy",
	siteUrl: "https://nizam.my.id",
	applicationName: "Nizam",

	keywords: [
		"nizam",
		"nizzami",
		"nizzami ramdhan",
		"nizzami ramdhan arraudy",
		"nizam portofolio",
		"nizam software engineer",
		"intervyou",
	],

	openGraph: {
		type: "website",
		url: "https://nizam.my.id",
		title: "Nizam | Portofolio",
		siteName: "Nizam | Portofolio",
		description: "My name is Nizam, This is my portofolio website.",
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Nizam Portofolio",
				width: 1200,
				height: 630,
			},
		],
	},
};

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Nizzami Ramdhan Arraudy",
	url: "https://nizam.my.id",
	jobTitle: "Full Stack Software Engineer",
	worksFor: [
		{ "@type": "Organization", name: "Vouch Technology" },
		{ "@type": "Organization", name: "Intervyou" },
	],
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "Universitas Islam Negeri Sunan Gunung Djati Bandung",
	},
	sameAs: [
		"https://github.com/Nizzami",
		"https://www.linkedin.com/in/nizzamiramdhan/",
		"https://www.instagram.com/nizaam_ramdhan/",
	],
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${poppins.variable} ${jost.variable}`}>
			<body>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Chat />
				<Analytics />
			</body>
		</html>
	);
}
