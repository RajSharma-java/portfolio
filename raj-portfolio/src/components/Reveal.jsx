import { useReveal } from '../hooks/usePortfolioHooks';

export function Reveal({
  as: Component = 'div',
  className = '',
  delayClass = '',
  reduceMotion = false,
  children,
  ...rest
}) {
  const { ref, isVisible } = useReveal(reduceMotion);
  const classes = [
    'reveal',
    delayClass,
    className,
    isVisible ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component ref={ref} className={classes} {...rest}>
      {children}
    </Component>
  );
}
