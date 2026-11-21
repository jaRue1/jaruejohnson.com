import Head from "next/head"
import Navbar from "../components/Navbar"
import About from "../components/About"
import Banner from "../components/Banner"
import LeftSide from "../components/LeftSide"
import RightSide from "../components/RightSide"
import Experience from "../components/Experience"
import Approach from "../components/Approach"
import Showcase from "../components/Showcase"
import Archive from "../components/Archive"
import Contact from "../components/Contact"
import Footer from "../components/Footer"

import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SITE_IMAGE, SITE_AUTHOR } from "../data/seo"
import { motion } from "framer-motion"
export default function Home() {
  return (
    <>
      <Head>
        <title>{SITE_NAME} - Staff Engineer</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`${SITE_NAME} - Staff Engineer`} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:image" content={SITE_IMAGE} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${SITE_NAME} - Staff Engineer`} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <link rel="icon" href="/favicon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: SITE_AUTHOR,
              url: SITE_URL,
              jobTitle: "Staff Engineer",
              worksFor: {
                "@type": "Organization",
                name: "Cypher Learning",
              },
              alumniOf: [
                { "@type": "Organization", name: "Torticity" },
                { "@type": "Organization", name: "Watsco Ventures" },
              ],
              knowsAbout: [
                "AI Infrastructure",
                "Network Engineering",
                "TypeScript",
                "Ruby on Rails",
                "AWS",
                "Terraform",
                "Docker",
                "Kubernetes",
                "NVIDIA DGX",
                "Agentic Engineering",
              ],
              image: SITE_IMAGE,
              sameAs: [
                "https://github.com/jaRue1",
                "https://linkedin.com/in/jarue-johnson-9a08241ab",
                "https://medium.com/@jaruejohnson",
              ],
            }),
          }}
        />
      </Head>
      <main className="font-bodyFont w-full min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-textLight overflow-x-hidden overflow-y-scroll scrollbar scrollbar-track-textDark/20 scrollbar-thumb-textDark/60 relative">
        {/* Subtle background pattern overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-textOrange/5 via-transparent to-textOrange/3 pointer-events-none" />
        
        {/* Floating background elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-textOrange/10 rounded-full blur-3xl animate-pulse opacity-30" />
        <div className="absolute top-1/3 right-20 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl animate-pulse opacity-20" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-500/8 rounded-full blur-3xl animate-pulse opacity-15" style={{ animationDelay: '4s' }} />
        
        <div className="relative z-10">
          <Navbar />
          <div className="w-full xl:flex items-center gap-20 justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="hidden xl:inline-flex w-32 h-full fixed left-0 bottom-0 z-20"
            >
              <LeftSide />
            </motion.div>

            <div className="w-full mx-auto p-4">
              <Banner />
              <About />
              <Experience />
              <Approach />
              <Showcase />
              <Contact />
              <Footer />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="hidden xl:inline-flex w-32 h-full fixed right-0 bottom-0 z-20"
            >
              <RightSide />
            </motion.div>
          </div>
        </div>
      </main>
    </>
  )
}
