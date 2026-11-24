import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function EarlyCareer() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        Network Technician{" "}
        <span className="text-textOrange tracking-wide">
          Various Businesses
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        2014 - 2019
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Started in technology at age 16 through a family connection to systems
            engineering. Five years of hands-on networking, hardware troubleshooting,
            and general IT support before writing a single line of professional code.
            This infrastructure foundation is what separates the profile from a
            typical bootcamp pipeline.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              Networking (switches, routers) · Hardware Diagnostics · Cabling · General IT Support
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default EarlyCareer
