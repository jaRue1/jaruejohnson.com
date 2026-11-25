import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function BocaCode() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        Teacher Assistant{" "}
        <span className="text-textOrange tracking-wide">
          @Boca Code
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        May 2022 - Nov 2022
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Part-time teaching role at a Boca Raton coding bootcamp, concurrent
            with Torticity. Mentored students through the full-stack curriculum:
            HTML, CSS, JavaScript, React, TypeScript, Node.js, Express, MySQL,
            MongoDB, and AWS. Teaching solidified fundamentals; explaining
            closures, async/await, and database design to beginners forced a
            deeper understanding than production use alone.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              JavaScript · TypeScript · React · Node.js · Express · MySQL · MongoDB · AWS
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default BocaCode
