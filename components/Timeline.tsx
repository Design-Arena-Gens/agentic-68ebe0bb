import { milestones } from "@/data/story";

export default function Timeline() {
  return (
    <div className="relative mt-12 border-l-2 border-amber-400 pl-8">
      {milestones.map((milestone, index) => (
        <div key={milestone.id} className="relative mb-12 last:mb-0">
          <span className="absolute -left-[41px] flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-100 font-display text-lg text-amber-700 shadow-lg shadow-amber-900/15">
            {index + 1}
          </span>
          <h3 className="font-display text-2xl font-semibold text-earthen-700">
            {milestone.title}
          </h3>
          <p className="mt-3 text-base leading-7 text-earthen-600">
            {milestone.description}
          </p>
          <div className="mt-4 rounded-2xl bg-gradient-to-r from-amber-100 via-amber-50 to-transparent p-4 text-sm font-semibold text-amber-700 shadow-inner">
            {milestone.result}
          </div>
        </div>
      ))}
    </div>
  );
}
