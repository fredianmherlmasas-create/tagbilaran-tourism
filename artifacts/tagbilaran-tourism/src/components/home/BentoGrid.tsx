import { motion } from "framer-motion";
import CreativeCityWidget from "./CreativeCityWidget";
import HeritageGatewayModule from "./HeritageGatewayModule";
import LocalUtilityCard from "./LocalUtilityCard";
import TagBeatsWidget from "./TagBeatsWidget";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function BentoGrid() {
  return (
    <div className="w-full" data-testid="bento-grid">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">
          City Dashboard
        </span>
        <h2 className="mt-2 font-serif font-bold text-3xl md:text-4xl text-foreground leading-tight">
          A City Alive With
          <span className="text-primary"> Purpose</span>
        </h2>
      </motion.div>

      {/* Bento layout */}
      <div className="grid grid-cols-12 grid-rows-[auto_auto] gap-4">
        {/* CreativeCityWidget — tall, left */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-12 md:col-span-5 row-span-2 min-h-[420px]"
          style={{ willChange: "transform, opacity" }}
        >
          <CreativeCityWidget />
        </motion.div>

        {/* HeritageGatewayModule — wide, top right */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-12 md:col-span-7 min-h-[200px]"
          style={{ willChange: "transform, opacity" }}
        >
          <HeritageGatewayModule />
        </motion.div>

        {/* LocalUtilityCard — bottom right, medium */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-8 md:col-span-4 min-h-[180px]"
          style={{ willChange: "transform, opacity" }}
        >
          <LocalUtilityCard />
        </motion.div>

        {/* TagBeatsWidget — bottom far right, small */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="col-span-4 md:col-span-3 min-h-[180px]"
          style={{ willChange: "transform, opacity" }}
        >
          <TagBeatsWidget />
        </motion.div>
      </div>
    </div>
  );
}
