import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function FlexShopper() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        System Administrator{" "}
        <span className="text-textOrange tracking-wide">
          @FlexShopper
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Feb 2021 - Apr 2021
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            First sysadmin title. Led migration of users from on-premise
            Exchange to Azure. Managed Active Directory, repaired enterprise
            hardware, troubleshot networking issues. The cloud migration was
            the turning point that led to platform engineering.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              Active Directory · Azure · Exchange (on-prem + cloud)
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default FlexShopper
