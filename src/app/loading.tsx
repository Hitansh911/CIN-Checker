export default function Loading() {
  return (
    <main className="page-loading" aria-busy="true" aria-live="polite">
      <div className="loading-card">
        <span className="spinner lg" aria-hidden="true" />
        <p className="loading-title">Loading FileSure…</p>
        <div className="skeleton-stack" aria-hidden="true">
          <div className="skeleton-line w-60" />
          <div className="skeleton-line w-100" />
          <div className="skeleton-line w-80" />
        </div>
      </div>
    </main>
  );
}
