export default function QuoteHighlight() {
  return (
    <blockquote className="relative rounded-3xl border border-dashed border-amber-300 bg-white/70 p-8 text-center shadow-xl shadow-amber-900/10">
      <span className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-amber-500 text-2xl font-bold text-white">
        “
      </span>
      <p className="font-display text-2xl text-earthen-700">
        “जिनके कदम मिट्टी में गढ़े होते हैं, वे आंधियों से कभी नहीं घबराते।”
      </p>
      <footer className="mt-4 text-sm font-semibold uppercase tracking-widest text-amber-600">
        रामू किसान
      </footer>
    </blockquote>
  );
}
