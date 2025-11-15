const tips = [
  {
    title: "टपक सिंचाई",
    description:
      "हर पौधे की जड़ तक उतना ही पानी पहुँचाना जितना जरूरी है, जिससे पानी की बर्बादी रुके।",
    impact: "लगभग ५०% तक पानी की बचत।"
  },
  {
    title: "मल्चिंग",
    description:
      "मिट्टी पर पत्तों और घास की परत बिछाकर नमी को लंबे समय तक बनाए रखना।",
    impact: "मिट्टी ठंडी रहती है और खरपतवार कम उगते हैं।"
  },
  {
    title: "फसल चक्र",
    description:
      "कम पानी वाली फसलों का चुनाव करके खेत की ज़रूरतों को मौसम के अनुसार ढालना।",
    impact: "सूखे में भी खेत उत्पादक बना रहता है।"
  }
];

export default function WaterSavingTips() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {tips.map((tip) => (
        <article
          key={tip.title}
          className="flex flex-col justify-between rounded-3xl border border-amber-200 bg-white/80 p-6 shadow-md shadow-amber-900/10 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <header>
            <h3 className="font-display text-xl font-semibold text-earthen-700">
              {tip.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-earthen-600">
              {tip.description}
            </p>
          </header>
          <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-700">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />
            {tip.impact}
          </p>
        </article>
      ))}
    </div>
  );
}
