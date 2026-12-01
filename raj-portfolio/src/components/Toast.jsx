import { Icon } from './Icon';

export function Toast({ message, visible }) {
  return (
    <div
      className={`toast${visible ? ' is-visible' : ''}`}
      id="toast"
      role="status"
      aria-live="polite"
    >
      {message && (
        <>
          <Icon name="check" ariaHidden="true" />
          <span>{message}</span>
        </>
      )}
    </div>
  );
}
