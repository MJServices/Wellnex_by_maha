import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardHeader, CardContent } from "./ui/Card";
import Button from "./ui/Button";
import {
  Brain,
  Calendar,
  MessageCircle,
  Stethoscope,
  Dumbbell,
  BarChart3,
  Users,
  Clock,
  Download,
} from "lucide-react";

const Apps = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const apps = [
    {
      name: "SoulWhispers",
      tagline: "Your Pocket-Sized Wellness Companion",
      description:
        "SoulWhispers is a mindfulness and emotional wellness app designed to help users reconnect with their inner calm. Through guided meditations, reflective journaling, and AI-powered mood tracking, SoulWhispers nurtures mental clarity and emotional resilience in a fast-paced world.",
      gradient: "from-purple-500 to-pink-500",
      features: [
        { icon: Stethoscope, text: "Telehealth and diagnostics" },
        { icon: MessageCircle, text: "Mood journaling with AI insights" },
        { icon: Brain, text: "Personalized providers" },
        { icon: Calendar, text: "Seamless booking & check-in" },
      ],
    },
    {
      name: "GymKey",
      tagline: "Smart Access to Fitness, Anytime",
      description:
        "GymKey is your digital passport to fitness freedom. Whether you're a gym owner or a fitness enthusiast, GymKey connects users with partner gyms, tracks workouts, and simplifies access—all from a single app.",
      gradient: "from-primary-500 to-cyan-500",
      features: [
        { icon: Dumbbell, text: "Seamless check-in at partner gyms" },
        { icon: BarChart3, text: "Workout tracking and analytics" },
        { icon: Users, text: "Membership management for owners" },
        { icon: Clock, text: "Real-time class schedules" },
      ],
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Flagship Apps
          </h2>
          <p className="text-lg text-gray-600">
            Powerful tools designed for your wellness journey
          </p>
        </motion.div>

        <div className="space-y-12">
          {apps.map((app, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-shadow duration-300">
                <div className="md:flex">
                  <div
                    className={`md:w-1/3 bg-gradient-to-br ${app.gradient} p-12 flex items-center justify-center`}
                  >
                    <div className="text-center text-white">
                      <h3 className="text-4xl font-bold mb-2">{app.name}</h3>
                      <p className="text-lg opacity-90">{app.tagline}</p>
                    </div>
                  </div>
                  <div className="md:w-2/3 p-8">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {app.description}
                    </p>
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-4">
                        Key Features:
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {app.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                              <feature.icon className="w-5 h-5 text-primary-600" />
                            </div>
                            <span className="text-gray-700 text-sm">
                              {feature.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <Button className="group">
                      <Download className="w-4 h-4 mr-2" />
                      Download {app.name}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apps;
