/* eslint-disable react-refresh/only-export-components */
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { sideApps } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const SideApps = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Side projects</p>
        <h2 className={styles.sectionHeadText}>Made for fun.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        Small web apps I build in my spare time, each one a single idea done
        properly. React and TypeScript, installable on a phone, and all of
        them live.
      </motion.p>

      <ul className="mt-14 grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3 sm:gap-6">
        {sideApps.map((app) => (
          <li key={app.slug}>
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full bg-tertiary rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <img
                src={`/side-apps/${app.slug}.webp`}
                alt={`${app.name} share card`}
                width={640}
                height={336}
                loading="lazy"
                className="w-full h-auto block"
              />
              <div className="p-3 sm:p-5">
                <h3 className="text-white font-bold text-[16px] sm:text-[20px]">{app.name}</h3>
                <p className="hidden sm:block mt-2 text-secondary text-[14px]">{app.pitch}</p>
                <p className="mt-2 text-[12px] sm:text-[13px] blue-text-gradient break-all">
                  {app.url.replace("https://", "")} ↗
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

export default SectionWrapper(SideApps, "fun");
