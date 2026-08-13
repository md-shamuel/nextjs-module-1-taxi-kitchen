const Spinner = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-slate-400">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-teal-400" />
      <span className="text-sm">{label}</span>
    </div>
  );
};

export default Spinner;
