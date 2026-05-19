type BreadcrumbsProps = {
  items: {
    label: string;
    href?: string;
  }[];
};

export default function Breadcrumbs({
  items,
}: BreadcrumbsProps) {
  return (
    <nav
      style={{
        marginBottom: "30px",
        fontSize: "14px",
      }}
    >
      {items.map((item, index) => (
        <span key={item.label}>
          {item.href ? (
            <a href={item.href}>
              {item.label}
            </a>
          ) : (
            item.label
          )}

          {index < items.length - 1 && " / "}
        </span>
      ))}
    </nav>
  );
}