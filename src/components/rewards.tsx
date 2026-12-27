import { motion } from 'framer-motion'

const STEPS = [
  { number: '01', title: 'PLAY', text: 'Explore games and take part in activities available inside TREX.' },
  { number: '02', title: 'EARN', text: 'Collect eligible rewards and keep track of your activity.' },
  { number: '03', title: 'EXCHANGE', text: 'Review supported options and exchange availability in the app.' },
]

export default function Rewards() {
  return (
    <section className="rewards" id="earn">
      <div className="rewards-inner">
        <div className="section-topline"><p className="eyebrow">03 / EARN &amp; EXCHANGE</p><span className="section-index">REWARDS SYSTEM</span></div>
        <div className="rewards-heading">
          <p className="section-kicker">MAKE EVERY SESSION COUNT</p>
          <h2 data-split>YOUR TIME.<br /><span className="type-outline">YOUR REWARDS.</span></h2>
          <p className="rewards-lead">Play, collect and manage your TREX rewards from one simple place. Available reward options are shown inside the app.</p>
          <a className="btn line rewards-action" href="https://t.me/Trexwalletcombot" target="_blank" rel="noreferrer">OPEN TREX APP <span aria-hidden="true">↗</span></a>
        </div>
        <div className="reward-steps">
          {STEPS.map((step, index) => (
            <motion.article className="reward-step" key={step.number} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .5, delay: index * .1 }}>
              <span className="step-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><span className="step-mark" aria-hidden="true">↗</span>
            </motion.article>
          ))}
        </div>
        <p className="reward-disclaimer">Reward values, supported assets, eligibility and exchange availability are subject to the latest information displayed in the TREX app.</p>
      </div>
    </section>
  )
}
