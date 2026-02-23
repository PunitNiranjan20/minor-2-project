const Loader = ({ text = "Loading...", fullScreen = false }) => {
  return (
    <div
      className={`flex items-center justify-center ${fullScreen ? "min-h-screen" : "min-h-[200px]"}`}
    >
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/90 px-4 py-3 shadow-soft backdrop-blur">
        <span className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
        <span className="text-sm font-medium text-slate-700">{text}</span>
      </div>
    </div>
  );
};

export default Loader;
