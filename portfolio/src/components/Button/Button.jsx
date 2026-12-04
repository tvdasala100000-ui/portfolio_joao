function Button({
  children,
  variante = 'primario',
  onClick,
  href,
  target,
  rel,
}) {
  const className = `botao botao--${variante}`

  if (href) {
    return (
      <a className={className} href={href} target={target} rel={rel}>
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button