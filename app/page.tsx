import StorySection from "@/components/StorySection";
import Timeline from "@/components/Timeline";
import WaterSavingTips from "@/components/WaterSavingTips";
import QuoteHighlight from "@/components/QuoteHighlight";

const stats = [
  {
    label: "टपक सिंचाई से बचत",
    value: "48%",
    detail: "पानी की खपत पिछले साल से कम"
  },
  {
    label: "फसल का दाम",
    value: "₹2250",
    detail: "प्रति क्विंटल औसत मूल्य"
  },
  {
    label: "परिवार की मेहनत",
    value: "3",
    detail: "हाथ, मगर हौसला अनगिनत"
  }
];

export default function Page() {
  return (
    <main className="relative mx-auto max-w-6xl space-y-16 px-6 py-16 md:py-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-br from-amber-100 via-amber-50 to-transparent" />

      <header className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-3 rounded-full bg-earthen-100 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-earthen-700">
            सूखे से जूझती उम्मीद
          </span>
          <h1 className="font-display text-4xl font-semibold leading-tight text-earthen-800 md:text-5xl">
            रामू किसान की कहानी: मिट्टी, मेहनत और नवाचार से जन्मी जिद
          </h1>
          <p className="text-lg leading-8 text-earthen-600">
            दो बीघा जमीन, सीमित साधन और एक सूखा साल। फिर भी रामू ने हार नहीं
            मानी। यह कहानी है धैर्य, परिवार की ताकत और नई तकनीक अपनाने की।
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-amber-700">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2">
              ✅ रोज़ की मेहनत, रोज़ की उम्मीद
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2">
              💧 हर बूंद का महत्व
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2">
              🌾 सूखे में भी हरी राहें
            </span>
          </div>
        </div>
        <aside className="rounded-3xl border border-amber-200 bg-white/70 p-6 shadow-lg shadow-amber-900/10">
          <h2 className="font-display text-2xl text-earthen-700">
            खेती का धैर्य सूचकांक
          </h2>
          <p className="mt-3 text-sm leading-6 text-earthen-600">
            बारिश की कमी के बावजूद रामू ने नवाचार के दम पर खेत को जिंदा रखा। यह
            सूचकांक उसकी यात्रा का जीवंत प्रमाण है।
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-earthen-700">
                <span>आत्मविश्वास</span>
                <span>92%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-amber-100">
                <div className="h-full w-[92%] rounded-full bg-amber-500" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-earthen-700">
                <span>साझेदारी</span>
                <span>84%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-amber-100">
                <div className="h-full w-[84%] rounded-full bg-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-earthen-700">
                <span>नवाचार</span>
                <span>76%</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-amber-100">
                <div className="h-full w-[76%] rounded-full bg-amber-300" />
              </div>
            </div>
          </div>
        </aside>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-amber-200 bg-white/80 p-6 text-center shadow-lg shadow-amber-900/10"
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              {stat.label}
            </h3>
            <p className="mt-4 font-display text-4xl text-earthen-700">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-earthen-500">{stat.detail}</p>
          </div>
        ))}
      </section>

      <StorySection
        title="सूखी धरती पर उगती हिम्मत"
        excerpt="रामू की सुबहों में मिट्टी की महक घुली रहती थी। दो बीघा जमीन पर भी वह चार बीघा जितनी मेहनत करता।"
        flair={<span>कड़ी मेहनत</span>}
      >
        <p>
          सूर्योदय से पहले खेत पहुँचना उसके लिए किसी पूजा से कम नहीं था। हल की
          चरमराहट, बैलों की धीमी चाल और पसीने की बूंदें—सब मिलकर उम्मीद का नया
          गीत गुनगुनाती थीं।
        </p>
        <p>
          मौसम साथ न देता, बीज महंगे हो जाते और मंडी में दाम कम मिलते। लेकिन
          थकन कभी उसकी आवाज़ में नहीं उतरती थी।
        </p>
      </StorySection>

      <Timeline />

      <StorySection
        title="जब सूखे ने दस्तक दी"
        excerpt="गाँव के तालाब सूख गए, नहरें थम गईं और खेतों की दरारों ने भविष्य को सवालों से भर दिया।"
        flair={<span>संकट</span>}
        invert
      >
        <p>
          कई किसान शहर की ओर निकल पड़े। पलायन ही राह दिखी। मगर रामू ने ठान लिया
          कि वह गाँव छोड़कर नहीं जाएगा। मिट्टी से उसका रिश्ता खून से भी गहरा था।
        </p>
        <p>
          उसने सूखे की मार का सामना करने के लिए घर और खेत दोनों में पानी बटोरने
          की नई तरकीबें गढ़ीं। सीता ने हर घड़े को कीमती बना दिया और मोहन ने किताब
          से सीखकर पिता का साथ बढ़ाया।
        </p>
      </StorySection>

      <QuoteHighlight />

      <section className="space-y-8 rounded-3xl border border-amber-200 bg-white/70 p-10 shadow-xl shadow-amber-900/10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display text-3xl font-semibold text-earthen-700">
            सूखे से लड़ने के उपाय
          </h2>
          <p className="max-w-xl text-sm leading-6 text-earthen-600">
            सरकारी योजना से मिली सहायता और आत्मविश्वास के दम पर रामू ने खेत में
            आधुनिक तरीके अपनाए। हर उपाय ने खेत को नई सांस दी।
          </p>
        </div>
        <WaterSavingTips />
      </section>

      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-100 via-amber-50 to-white p-10 shadow-xl shadow-amber-900/10">
        <h2 className="font-display text-3xl font-semibold text-earthen-700">
          परिवार की ताकत
        </h2>
        <p className="mt-4 text-base leading-7 text-earthen-600">
          सीता ने घर संभालते हुए हर संभव बचत की। मोहन ने पढ़ाई के साथ खेत में
          विज्ञान की बातें जोड़ीं। उन्होंने मिलकर पानी बचाने के लिए छोटे टैंक
          बनाए, छत से हर बूंद को कचरा हटाकर कुण्ड में भरा और गाँववालों को प्रेरित
          किया।
        </p>
        <p className="mt-4 text-base leading-7 text-earthen-600">
          खेत में जब पहली बार टपक सिंचाई की पाइपलाइन बिछी तो गाँव के बुजुर्गों ने
          ताली बजाकर हौसला बढ़ाया। उसी दिन रामू ने सीता से कहा, “अब सूखा भी हमसे
          डरता है।”
        </p>
      </section>

      <footer className="rounded-3xl border border-amber-300 bg-white/80 p-8 text-center text-sm font-semibold text-amber-700 shadow-inner shadow-amber-900/5">
        यह कहानी हमें बताती है कि सीमित साधनों में भी नवाचार और परिवार का साथ
        मुश्किलों को अवसर में बदल सकता है।
      </footer>
    </main>
  );
}
