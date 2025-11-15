import type { ReactNode } from "react";

type StorySectionProps = {
  title: string;
  excerpt: string;
  children: ReactNode;
  flair?: ReactNode;
  invert?: boolean;
};

export default function StorySection({
  title,
  excerpt,
  children,
  flair,
  invert = false
}: StorySectionProps) {
  return (
    <section
      className={`relative overflow-hidden rounded-3xl border border-amber-200 bg-white/70 px-8 py-10 shadow-lg shadow-amber-900/10 backdrop-blur ${
        invert ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="space-y-4 md:w-7/12">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {flair}
        </span>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-earthen-700">
          {title}
        </h2>
        <p className="text-lg font-medium text-earthen-500">{excerpt}</p>
        <div className="space-y-3 text-base leading-7 text-earthen-700">
          {children}
        </div>
      </div>
      <div className="mt-8 md:mt-0 md:w-5/12 md:px-8 md:py-4">
        <div className="h-full rounded-2xl bg-gradient-to-br from-amber-200/80 via-amber-100/90 to-amber-50 p-6 shadow-inner">
          <ul className="space-y-3 text-sm font-semibold text-amber-800">
            <li className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-white">
                १
              </span>
              धैर्य और अनुशासन से हर दिन की शुरुआत।
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-white">
                २
              </span>
              परिवार और समुदाय की ताकत पर भरोसा।
            </li>
            <li className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-white">
                ३
              </span>
              नवाचार और सीखने की भावना।
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
