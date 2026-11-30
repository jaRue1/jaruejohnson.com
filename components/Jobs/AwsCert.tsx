import React from "react"
import { motion } from "framer-motion"
import { TiArrowForward } from "react-icons/ti"

function AwsCert() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1 }}
    >
      <h3 className="flex gap-1 font-medium text-xl font-titleFont xs:text-xs sm:text-base sm:items-center sml:text-xl">
        Certifications
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        Professional credentials
      </p>

      {/* Earned */}
      <p className="mt-6 text-xs uppercase tracking-wider text-textOrange/70 font-semibold">
        Earned
      </p>
      <ul className="mt-3 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold">AWS Certified Developer Associate</span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textOrange/40 text-textOrange">
              Expired Dec 2025
            </span>
            <br />
            <span className="text-textDark text-sm">
              AWS service APIs, CLI, SDKs, containers, and CI/CD pipelines.
              Renewing as Solutions Architect Associate.{" "}
              <a
                href="https://www.credly.com/badges/71b8fb33-2255-4c0c-bc47-d62aa2fe1b9b/linked_in_profile"
                target="_blank"
                className="text-textOrange hover:underline"
              >
                View on Credly
              </a>
            </span>
          </span>
        </li>
      </ul>

      {/* Divider */}
      <div className="my-6 w-full h-[1px] bg-gradient-to-r from-transparent via-textDark/30 to-transparent" />

      {/* Planned */}
      <p className="text-xs uppercase tracking-wider text-textDark font-semibold">
        Planned
      </p>
      <ul className="mt-3 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textLight/80">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold text-textLight">
              HashiCorp Terraform Associate (004)
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textDark/40 text-textDark">
              Planned
            </span>
            <br />
            <span className="text-textDark text-sm">
              Infrastructure as Code certification covering Terraform workflows,
              modules, state management, and provider configuration.
            </span>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight/80">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold text-textLight">
              AWS Solutions Architect Associate (SAA-C03)
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textDark/40 text-textDark">
              Planned
            </span>
            <br />
            <span className="text-textDark text-sm">
              Cloud architecture design, high availability, security,
              and cost optimization across AWS services.
            </span>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight/80">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold text-textLight">
              NVIDIA NCA-AIIO
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textDark/40 text-textDark">
              Planned
            </span>
            <br />
            <span className="text-textDark text-sm">
              AI Infrastructure and Operations covering GPU clusters,
              DGX systems, monitoring, and Kubernetes for AI workloads.
            </span>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight/80">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold text-textLight">
              AWS AI Practitioner (AIF-C01)
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textDark/40 text-textDark">
              Planned
            </span>
            <br />
            <span className="text-textDark text-sm">
              Generative AI foundations, foundation models, responsible AI,
              and security governance for AI solutions.
            </span>
          </span>
        </li>
        <li className="text-base flex gap-2 text-textLight/80">
          <span className="text-textOrange mt-1">
            <TiArrowForward />
          </span>
          <span>
            <span className="font-semibold text-textLight">
              NVIDIA NCP-AII
            </span>
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full border border-textDark/40 text-textDark">
              Planned
            </span>
            <br />
            <span className="text-textDark text-sm">
              AI Infrastructure Professional covering DGX system deployment,
              cluster bring-up, verification, and GPU workload orchestration.
            </span>
          </span>
        </li>
      </ul>
    </motion.div>
  )
}

export default AwsCert
