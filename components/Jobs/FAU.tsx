import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function FAU() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        Help Desk Technician{" "}
        <span className="text-textOrange tracking-wide">
          @Florida Atlantic University
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Feb 2019 - Aug 2019
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            First formal IT role. Front-line help desk support for university
            staff and students. Managed user accounts and group policies in
            Active Directory, deployed encryption software, configured VPN,
            reimaged systems, and provided Tier 1 support.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              Microsoft Active Directory · VPN · Windows OS · Network Printers
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default FAU
