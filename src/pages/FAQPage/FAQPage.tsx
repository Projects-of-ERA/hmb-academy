import './FAQPage.css';

const faqSections = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    theme: 'dark',
    questions: [
      {
        question: 'Do I need any experience\nto start?',
        answer:
          "No. Most people come to their first training without any experience in medieval battles, and the programme is built so you can start from scratch. If you have a background in combat sports or are already in good shape, that's a real advantage: it will help you progress faster.",
      },
      {
        question: 'Do I need to be in good shape?',
        answer:
          'No, physical training is part of the programme from day one. How far you go depends on your goals. You can train for yourself and gradually get stronger, or set yourself ambitious goals and work towards them step by step with your coach.',
      },
      {
        question: 'Is there an age limit?',
        answer: 'Our academies are open to men and women aged 18 and over.',
      },
      {
        question: 'I already fight in HMB. Can\u00A0I\u00A0join?',
        answer:
          "Yes, and you don't have to leave your club to do it. You can train at the academy, compete for the academy team and still fight for your own club.",
      },
      {
        question: 'What happens at the first training?',
        answer:
          'The coach will introduce you to the sport, explain the different categories and ask about your interests and goals. Then you start with the basics: a warm-up, some physical conditioning, basic technique, work on training equipment and drills in pairs and small groups.',
      },
      {
        question: 'What should I bring?',
        answer:
          'Sportswear, comfortable training shoes and a bottle of water. The academy provides the training gear.',
      },
      {
        question: 'Is the first training really free?',
        answer:
          "Yes. Your first training costs nothing and commits you to nothing. Come, try it and decide whether it's for you.",
      },
      {
        question: 'How do I sign up?',
        answer:
          'Click Try for free, choose your academy and leave your contacts. The academy will get in touch to agree on a day. You can also text or call the academy directly.',
      },
    ],
  },
  {
    id: 'training-safety',
    title: 'Training and Safety',
    theme: 'light',
    questions: [
      {
        question: 'How often are trainings held?',
        answer:
          'Each academy has its own schedule, but there are usually two or three trainings a week. Many fighters also go to the gym on other days to build strength and stamina.',
      },
      {
        question: 'How long until I can fight in armour?',
        answer:
          "It depends on your level of preparation and your goals. You can try on armour and have a go in steel quite early, just to see how it feels and whether you enjoy it. Still, the first stage of training takes place mostly in soft gear, where you build the technique and conditioning you'll need in steel.",
      },
      {
        question: 'Can I train if I only want to stay in shape and not compete?',
        answer:
          'Of course. Plenty of people train for fitness, for the atmosphere or simply because they enjoy it. Competing is an option, never a requirement.',
      },
    ],
  },
  {
    id: 'armour-costs',
    title: 'Armour and Costs',
    theme: 'dark',
    questions: [
      {
        question: 'Do I need to buy armour?',
        answer:
          'Not at the start. The academy provides soft gear for your first months of training. When you are ready to move to steel, the academy will help you choose and buy your armour.',
      },
      {
        question: 'How much does a full kit cost?',
        answer:
          'Prices vary a lot. A full kit usually costs between €1,000 and €3,000, depending on the type of armour, the materials and the maker. To start, many fighters put together a kit from second-hand armour, which can be found at a much lower price.',
      },
      {
        question: 'How heavy is the armour?',
        answer:
          "It depends on the category, the fighter's build and the materials. Duel kits are lighter, around 15–20 kg. Buhurt kits weigh about 25–30 kg on average; steel armour is heavier, titanium is lighter.",
      },
      {
        question: 'Can the academy help me get armour?',
        answer:
          'Yes. Academies have contacts with trusted armourers, can offer special prices for academy members and help you find good second-hand gear. Your coach will help you decide what you need first and what can wait.',
      },
    ],
  },
  {
    id: 'competitions',
    title: 'Competitions',
    theme: 'light',
    questions: [
      {
        question: 'When can I take part in my first tournament?',
        answer:
          'In soft categories, you can compete at the HMB Academies Cup after just a few months of training. In steel categories, the decision is up to your coach and depends on your technical and physical level, but many fighters make their debut within their first year.',
      },
      {
        question: 'Can academy fighters compete at Magna Carta events?',
        answer:
          "Yes. At many Magna Carta events, the network fields a joint academy team that brings together fighters from different academies. For many students, it's their first experience on an international stage, fighting alongside teammates from other countries.",
      },
    ],
  },
] as const;

export function FAQPage() {
  return (
    <main className="faq-page">
      {faqSections.map((section, sectionIndex) => (
        <section
          className={`faq-section faq-section--${section.theme}`}
          id={section.id}
          key={section.id}>
          <div className="faq-section-container mx-auto w-full px-4 lg:px-10">
            <div className="faq-section-header">
              {sectionIndex === 0 && <h1 className="faq-page-title">FAQ</h1>}

              <h2
                className={`faq-section-heading ${
                  section.theme === 'light' ? 'faq-section-heading--plate' : ''
                }`}>
                {section.title}
              </h2>
            </div>

            <div className="faq-list">
              {section.questions.map((item, index) => (
                <div className="faq-item" key={item.question}>
                  <span className="faq-item-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <h3 className="faq-item-question">{item.question}</h3>

                  <p className="faq-item-answer">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
