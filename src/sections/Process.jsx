import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from '../components/ui/Section';
import { Search, Layout, Code, Bug, Rocket, Headset } from 'lucide-react';;

const Process = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const steps = [
    { icon: Search, title: 'Discovery', description: 'Understanding your needs and goals' },
    { icon: Layout, title: 'Planning', description: 'Creating a roadmap for success' },
    { icon: Code, title: 'Development', description: 'Building your solution with Code' },
    { icon: Bug, title: 'Testing', description: 'Ensuring quality and performance' },
    { icon: Rocket, title: 'Deployment', description: 'Launching your product to the world' },
    { icon: Headset, title: 'Support', description: 'Ongoing maintenance and updates' },
  ];

  return (
    <Section id="process" title="Development Process" subtitle="How I bring your ideas to life">
      <div ref={ref} className="relative">
        {/* Timeline line */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent transform -translate-x-1/2" />

        <div className="space-y-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center gap-8 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="glass-card rounded-2xl p-6 inline-block">
                    <div className={`flex items-center gap-4 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>{step.title}</h3>
                        <p className="text-muted">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:flex w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary items-center justify-center z-10 flex-shrink-0">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>

                <div className="flex-1" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Process;
