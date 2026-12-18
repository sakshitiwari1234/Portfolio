export function CertificateItem({ item }) {
  const hasResource = Boolean(item.url);

  return (
    <li className="archive-entry">
      {hasResource ? (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="archive-entry-link"
        >
          <span className="archive-entry-num" aria-hidden="true">
            {item.index}
          </span>
          <span className="archive-entry-title">{item.displayTitle}</span>
          <span className="archive-entry-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      ) : (
        <div className="archive-entry-link is-unlinked">
          <span className="archive-entry-num" aria-hidden="true">
            {item.index}
          </span>
          <span className="archive-entry-title">{item.displayTitle}</span>
        </div>
      )}
    </li>
  );
}
