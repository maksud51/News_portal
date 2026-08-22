export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-ink/60">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-brand" />
      <p className="mt-3 text-sm">{label}</p>
    </div>
  );
}
