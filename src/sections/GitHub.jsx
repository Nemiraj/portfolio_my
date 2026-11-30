import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import CountUp from 'react-countup';
import { FaGithub as Github } from 'react-icons/fa';
import { Star, GitFork, Eye, Code } from 'lucide-react';

const GitHub = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { icon: Github, label: 'Repositories', value: 15, suffix: '+' },
    { icon: Star, label: 'Projects Shipped', value: 10, suffix: '+' },
    { icon: GitFork, label: 'APIs & Modules', value: 20, suffix: '+' },
    { icon: Eye, label: 'Clients Served', value: 5, suffix: '+' },
  ];

  const languages = [
    { name: 'Python / Django', percentage: 30, barClass: 'bg-blue-500' },
    { name: 'JavaScript / React', percentage: 28, barClass: 'bg-violet-500' },
    { name: 'PHP', percentage: 20, barClass: 'bg-cyan-500' },
    { name: 'HTML & CSS', percentage: 14, barClass: 'bg-emerald-500' },
    { name: 'Java / Android', percentage: 8, barClass: 'bg-slate-400' },
  ];

  return (
    <Section id="github" title="GitHub Statistics" subtitle="My coding activity and contributions">
      <div ref={ref} className="grid lg:grid-cols-2 gap-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {inView && (
                      <CountUp end={stat.value} suffix={stat.suffix} duration={2} />
                    )}
                  </div>
                  <p className="text-sm text-muted">{stat.label}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Languages */}
        <Card>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <Code className="w-6 h-6 text-primary" />
            Top Languages
          </h3>
          <div className="space-y-4">
            {languages.map((lang, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-muted">{lang.percentage}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${lang.percentage}%` } : {}}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className={`h-full ${lang.barClass} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Contribution Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-8"
      >
        <Card>
          <h3 className="text-xl font-semibold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Contribution Activity</h3>
          <div className="grid grid-cols-26 sm:grid-cols-52 gap-1">
            {[...Array(364)].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.8 + (index * 0.002) }}
                className="aspect-square rounded-sm"
                style={{
                  backgroundColor: (index * 37) % 10 > 6
                    ? `rgba(59, 130, 246, ${0.4 + (((index * 13) % 6) / 10)})`
                    : 'rgba(255, 255, 255, 0.05)'
                }}
              />
            ))}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 1 }}
        className="text-center mt-8"
      >
        <a
          href="https://github.com/Nemiraj"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-medium"
        >
          <Github className="w-5 h-5" />
          View GitHub Profile (@Nemiraj)
        </a>
      </motion.div>
    </Section>
  );
};

export default GitHub;
