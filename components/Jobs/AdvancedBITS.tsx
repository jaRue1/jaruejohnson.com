import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function AdvancedBITS() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        Tier 2 Enterprise Technician{" "}
        <span className="text-textOrange tracking-wide">
          @AdvancedBITS Inc.
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Dec 2019 - Feb 2021
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            First full-time role and deepest hardware/networking position.
            Administered devices in Microsoft Azure, wrote PowerShell scripts
            for automation, configured switches and routers, enabled Windows
            Autopilot for zero-touch provisioning. 15 months covering the full
            spectrum of enterprise IT: physical hardware, networking, scripting,
            and cloud administration.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              Microsoft Azure · PowerShell · Windows Autopilot · Networking Hardware
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default AdvancedBITS
