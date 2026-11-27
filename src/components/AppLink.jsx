import { useRouter } from "../context/RouterContext";

export function AppLink({ to, external = false, onClick, children, ...props }) {
  const { navigate } = useRouter();
  const isExternal =
    external ||
    to.startsWith("http://") ||
    to.startsWith("https://") ||
    to.startsWith("mailto:") ||
    to.startsWith("tel:");

  if (isExternal) {
    const isHttp = to.startsWith("http://") || to.startsWith("https://");
    return (
      <a
        href={to}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  function handleClick(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
    if (onClick) onClick(event);
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
