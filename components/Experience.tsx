import React, { useState } from "react"
import SectionTitle from "./SectionTitle"
import { motion } from "framer-motion"

import CypherLearning from "./Jobs/CypherLearning"
import Majorlinkx from "./Jobs/Majorlinkx"
import Torticity from "./Jobs/Torticity"
import EMSystems from "./Jobs/EMSystems"
import BocaCode from "./Jobs/BocaCode"
import Watsco from "./Jobs/Watsco"
import Incapital from "./Jobs/Incapital"
import FlexShopper from "./Jobs/FlexShopper"
import AdvancedBITS from "./Jobs/AdvancedBITS"
import FAU from "./Jobs/FAU"
import EarlyCareer from "./Jobs/EarlyCareer"
import AwsCert from "./Jobs/AwsCert"

const jobs = [
  { key: "cypher", name: "Cypher", component: CypherLearning },
  { key: "majorlinkx", name: "MajorLinkx", component: Majorlinkx },
  { key: "torticity", name: "Torticity", component: Torticity },
  { key: "emsystems", name: "EM Systems", component: EMSystems },
  { key: "bocacode", name: "Boca Code", component: BocaCode },
  { key: "watsco", name: "Watsco", component: Watsco },
  { key: "incapital", name: "Incapital", component: Incapital },
  { key: "flexshopper", name: "FlexShopper", component: FlexShopper },
  { key: "advancedbits", name: "AdvancedBITS", component: AdvancedBITS },
  { key: "fau", name: "FAU", component: FAU },
  { key: "earlycareer", name: "Early Career", component: EarlyCareer },
  { key: "certs", name: "Certs", component: AwsCert },
]

function Experience() {
  const [activeJob, setActiveJob] = useState("cypher")

  const ActiveComponent = jobs.find((j) => j.key === activeJob)?.component ?? CypherLearning

  return (
    <section
      id="experience"
      className="max-w-containerSmall mx-auto py-10 lgl:py-32 flex flex-col gap-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <SectionTitle title="My Experience" titleNum="02." />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="w-full mt-8 flex flex-col lg:flex-row gap-8"
      >
        {/* Job Navigation */}
        <div className="lg:w-64 shrink-0">
          <div className="bg-gradient-to-br from-gray-900/40 to-gray-800/20 border border-gray-700/30 rounded-2xl p-2 backdrop-blur-sm">
            <ul className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible scrollbar-none">
              {jobs.map((job, index) => (
                <motion.li
                  key={job.key}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  onClick={() => setActiveJob(job.key)}
                  className={`
                    ${activeJob === job.key
                      ? "bg-gradient-to-r from-textOrange/20 to-textOrange/10 border-l-textOrange text-textOrange shadow-lg shadow-textOrange/10"
                      : "border-l-transparent text-textDark hover:text-textLight hover:bg-gray-800/30"
                    }
                    relative min-w-[100px] lg:min-w-full border-l-4 lg:border-l-2 py-3 px-4 text-sm font-medium cursor-pointer
                    transition-all duration-300 rounded-xl lg:rounded-r-xl lg:rounded-l-none
                    hover:transform hover:translate-x-1 group whitespace-nowrap
                  `}
                >
                  <span className="relative z-10">{job.name}</span>

                  {activeJob === job.key && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-textOrange/10 to-transparent rounded-xl lg:rounded-r-xl lg:rounded-l-none"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-r from-textOrange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl lg:rounded-r-xl lg:rounded-l-none" />
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Job Content */}
        <motion.div
          key={activeJob}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 bg-gradient-to-br from-gray-900/40 to-gray-800/20 border border-gray-700/30 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden"
        >
          {/* Background decorative elements */}
          <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-textOrange/10 to-transparent rounded-full blur-xl" />
          <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-textOrange/5 to-transparent rounded-full blur-lg" />

          <div className="relative z-10">
            <ActiveComponent />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-8 w-full h-[1px] bg-gradient-to-r from-transparent via-textOrange to-transparent"
      />
    </section>
  )
}

export default Experience
