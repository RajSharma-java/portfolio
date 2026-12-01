import { TOOLKIT_ITEMS } from '../data/portfolioData';
import { Icon } from './Icon';

function ToolkitList({ ariaHidden = false }) {
  return (
    <ul className="toolkit-list" aria-hidden={ariaHidden || undefined}>
      {TOOLKIT_ITEMS.map((item) => (
        <li key={item.label}>
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function ToolkitStrip() {
  return (
    <div className="toolkit-strip" aria-label="Core technologies">
      <div className="container toolkit-inner">
        <span className="mono-label">Everyday toolkit</span>
        <div className="toolkit-marquee">
          <div className="toolkit-track">
            <ToolkitList />
            <ToolkitList ariaHidden />
          </div>
        </div>
      </div>
    </div>
  );
}
