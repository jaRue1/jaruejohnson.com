/* eslint-disable react/no-unescaped-entities */
import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function Majorlinkx() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-lg sm:items-center sml:text-xl">
        Founding Engineer
        <span className="text-textOrange tracking-wide">
          <a href="https://majorlinkx.com/" target="_blank">
            @Majorlinkx
          </a>
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Jun 2021 - Nov 2026
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            MajorLinkx is a development consultancy that delivers custom ERPs,
            cloud migrations, mobile apps, and AI infrastructure for small and
            mid-size businesses. Clients span food distribution, fitness,
            hospitality, beauty, and home services.{" "}
            <span className="text-textOrange">
              <a href="https://majorlinkx.com/" target="_blank">
                Learn More
              </a>
            </span>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            As Founding Engineer, I lead multiple projects from conception to completion, consistently delivering ahead of schedule while maintaining high code quality and client satisfaction.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span className="flex flex-col gap-2 ">
            <p>
              - Built a custom ERP covering finance, internal operations, logistics, and manufacturing workflows for a food distribution company
            </p>
            <p>
              - Led an AWS migration that reduced monthly infrastructure costs by 68%
            </p>
            <p>
              - Built websites and digital platforms for 10+ small businesses across fitness, hospitality, beauty, and home services
            </p>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />{" "}
          </span>
          <span>
            Technologies I work with include{" "}
            <span className="text-textOrange">
              React.js · NextJS · NuxtJS · NestJS · AWS · SST · Terraform · Git · SASS · Express.js · PostgreSQL · MySQL
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default Majorlinkx
