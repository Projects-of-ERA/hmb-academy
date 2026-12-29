import { motion } from 'motion/react';

import './WhyJoin.css';

const benefits = [
  {
    number: '01',
    title: 'A Proven Training System',
    description:
      "Every session follows a plan built by experienced coaches and tested over years of real fights. \nYou don't have to guess what to train: you follow a method that works.",
  },
  {
    number: '02',
    title: 'Trained by Europe’s\u00A0Top Fighters',
    description:
      "Our coaches aren't theorists. They are active tournament fighters who have tested every method on themselves and proven it in the lists.",
  },
  {
    number: '03',
    title: 'Help with\u00A0Armour',
    description:
      "You don't need an expensive kit to start. Academies provide soft training gear for your first steps, and when you're ready for steel, we help you order armour with the best value for money.",
  },
  {
    number: '04',
    title: 'Competition with\u00A0Equals',
    description:
      "Gain experience against opponents at your level at the HMB Academies Cup tournaments.\nAnd when you're ready, represent your academy at major Magna Carta events.",
  },
];

export function WhyJoin() {
  return (
    <section className="why-join" id="why-join">
      <div className="why-join-container mx-auto w-full px-4 lg:px-10">
        <h2 className="why-join-title">
          {/* DESKTOP */}
          <span className="why-join-title-desktop">
            <span>Why</span> Join an HMB Academy
          </span>

          {/* MOBILE / TABLET */}
          <span className="why-join-title-mobile">
            <span>Why Join</span>
            <span>An HMB</span>
            <span>Academy</span>
          </span>
        </h2>

        <div className="why-join-list">
          {benefits.map((benefit, index) => (
            <motion.div
              className="why-join-item"
              key={benefit.number}
              initial={{ opacity: 0, x: 160 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 2.8,
                delay: Math.min(index * 0.4, 1),
                ease: [0.22, 1, 0.36, 1],
              }}>
              <span className="why-join-number" aria-hidden="true">
                {benefit.number}
              </span>

              <div className="why-join-content">
                <h3 className="why-join-item-title">{benefit.title}</h3>
                <p className="why-join-description">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
