const LoadingSpinner = () => {
  return (
    <div
      className="flex items-center justify-center min-h-screen"
      style={{ background: "var(--bg)" }}
    >
      <div className="flex items-center justify-center">
        <div
          className="w-16 h-16 rounded-full border-4 border-[rgba(255,255,255,0.06)] border-t-transparent animate-spin"
          style={{ borderTopColor: "rgba(124,58,237,0.9)" }}
          aria-hidden
        />

        <span className="sr-only">Loading</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
