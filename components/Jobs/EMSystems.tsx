import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function EMSystems() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        AWS Developer{" "}
        <span className="text-textOrange tracking-wide">
          @EM Systems Solutions (SAMS)
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Oct 2023 - Sep 2025
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Contract engagement focused on AWS infrastructure transformation and
            frontend modernization. Led migration from EC2 to ECS Fargate,
            reducing monthly AWS costs by 68%. Designed resilient backend
            architecture, enforced security measures for AWS resources,
            streamlined CI/CD workflows, and led frontend migration from Next.js
            to Vue/Nuxt.js.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies:{" "}
            <span className="text-textOrange">
              AWS (EC2, ECS, IAM, VPC) · Terraform · TypeScript · Next.js · Vue.js · Nuxt.js · CI/CD
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default EMSystems
