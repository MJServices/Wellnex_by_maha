import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent } from "./ui/Card";
import { Quote } from "lucide-react";

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      quote:
        "SoulWhispers helped me find calm in chaos. It's like therapy in my pocket.",
      author: "Ayesha R.",
      location: "Karachi",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      quote:
        "GymKey has transformed how I manage my gym. My members love the convenience.",
      author: "Imran M.",
      location: "Gym Owner, Lahore",
      gradient: "from-primary-500 to-cyan-500",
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
            What People Are Saying
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
            >
              <Card className="h-full hover:shadow-2xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-xl mb-6`}
                  >
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-bold text-gray-900">
                      {testimonial.author}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
