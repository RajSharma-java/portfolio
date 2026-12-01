export function Icon({ name, className = '', ariaHidden }) {
  const classes = className ? `icon ${className}` : 'icon';
  return (
    <svg className={classes} aria-hidden={ariaHidden}>
      <use href={`#i-${name}`} />
    </svg>
  );
}
