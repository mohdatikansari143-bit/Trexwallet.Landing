import { useState } from 'react'

export default function Rewards() {
  const [trex, setTrex] = useState(2500)
  const coinSrc = `${import.meta.env.BASE_URL}Coin.png`

  return (
    <section className="rewards" id="earn">
      <img className="fcoin f1" src={coinSrc} alt="" aria-hidden="true" />
      <img className="fcoin f2" src={coinSrc} alt="" aria-hidden="true" />
      <img className="fcoin f3" src={coinSrc} alt="" aria-hidden="true" />
      <img className="fcoin f4" src={coinSrc} alt="" aria-hidden="true" />
      <p className="eyebrow" data-reveal>03 — EARN &amp; EXCHANGE</p>
      <h2 data-split>Play it. Earn it. Cash it.</h2>
      <p className="rate" data-reveal>
        <b>100 TREX</b> = <b className="g">1 USDT</b>
      </p>
      <div className="calc" data-reveal>
        <label htmlFor="trex">Slide your Trex Coins</label>
        <input id="trex" type="range" min={0} max={10000} step={100} value={trex} onChange={(e) => setTrex(Number(e.target.value))} />
        <div className="calc-out">
          <span>{trex.toLocaleString()} TREX</span>
          <span>→</span>
          <strong>{(trex / 100).toFixed(2)} USDT</strong>
        </div>
      </div>
    </section>
  )
}
