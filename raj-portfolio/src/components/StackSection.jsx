import { STACK_CATEGORIES } from '../data/portfolioData';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function StackSection({ reduceMotion, onSpotlightMove }) {
  return (
    <section className="section stack-section" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <Reveal className="section-head" reduceMotion={reduceMotion}>
          <div>
            <p className="section-kicker">
              <span>04</span> The toolkit
            </p>
            <h2 id="stack-title">Tools I reach for.</h2>
          </div>
          <p className="section-intro">
            No proficiency bars. Just the technologies I use to design, secure, store, and ship backend work.
          </p>
        </Reveal>

        <div className="stack-grid">
          {STACK_CATEGORIES.map((category) => (
            <Reveal
              key={category.title}
              className={`stack-card${category.core ? ' stack-core' : ''} spotlight`}
              delayClass={category.delayClass}
              reduceMotion={reduceMotion}
              onPointerMove={onSpotlightMove}
            >
              <div className="stack-card-head">
                <span className={`stack-icon ${category.iconTone}`}>
                  <Icon name={category.icon} />
                </span>
                <h3>{category.title}</h3>
              </div>
              <p>{category.description}</p>
              <ul className="stack-list">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
