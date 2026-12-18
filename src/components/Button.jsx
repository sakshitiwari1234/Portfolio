export function Button({
  children,
  href,
  external = false,
  variant = 'secondary',
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  const classes = `ui-btn ui-btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        {...rest}
      >
        <span>{children}</span>
        <span aria-hidden="true" className="ui-btn-arrow">
          ↗
        </span>
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      <span>{children}</span>
    </button>
  );
}
