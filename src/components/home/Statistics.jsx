import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaProjectDiagram, FaUsers, FaClock, FaCheckCircle } from 'react-icons/fa';
import statsData from '../../../content/statistics.json';

/* Counts up once when the section scrolls into view.
   Defined outside Statistics so it is not re-created (and reset) on re-render. */
const Counter = ({ value, suffix, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    const duration = 1800;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <span className="text-4xl md:text-5xl font-bold text-white">
      {count}
      {suffix}
    </span>
  );
};

const Statistics = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const stats = [
    { icon: FaProjectDiagram, value: statsData?.cadastral ?? 0, label: 'Cadastral Surveys Completed', suffix: '+' },
    { icon: FaClock, value: statsData?.years ?? 0, label: 'Years of Field Experience', suffix: '+' },
    { icon: FaUsers, value: statsData?.clients ?? 0, label: 'Clients Served', suffix: '+' },
    { icon: FaCheckCircle, value: statsData?.accuracy ?? 0, label: 'Accuracy Commitment', suffix: '%' },
  ];

  return (
    <section className="py-16 md:py-20 bg-secondary text-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          className="text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Experience Behind the Practice</h2>
          <p className="text-gray-300">
            The figures below reflect our Managing Director's prior surveying experience, brought into
            MapRivo Survey Consult.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map(({ icon: Icon, value, label, suffix }, index) => (
            <motion.div
              key={label}
              className="text-center rounded-xl bg-white/5 border border-white/10 py-8 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex justify-center mb-4">
                <Icon className="text-3xl md:text-4xl text-primary-light" />
              </div>
              <Counter value={value} suffix={suffix} start={inView} />
              <p className="text-gray-300 mt-2 text-sm md:text-base">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
