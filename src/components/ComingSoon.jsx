import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent } from "./ui/Card";
import Button from "./ui/Button";
import { Watch, Apple, Building2, ArrowRight } from "lucide-react";

const ComingSoon = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Watch, text: "Wearable integration" },
    { icon: Apple, text: "Nutrition and meal planning" },
    { icon: Building2, text: "Corporate wellness dashboards" },
  ];

  return (
    <section
      ref={ref}
      className="py-24 bg-gradient-to-br from-primary-600 to-purple-600 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What's Coming Next
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
            We're building a unified Wellnex Platform that brings together
            fitness, nutrition, mental health, and diagnostics into a single
            intelligent dashboard. Whether you're a user, trainer, or
            clinic—Wellnex will be your digital wellness command center.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-center text-white">
                Coming Soon:
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/10 rounded-xl p-4 backdrop-blur"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white font-medium">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-primary-600 hover:bg-gray-100 group"
          >
            Get Early Access
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ComingSoon;
