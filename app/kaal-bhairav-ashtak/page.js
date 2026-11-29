"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiArrowLeftLine } from "react-icons/ri";
import gsap from "gsap";

// ─── DATA ────────────────────────────────────────────────────────────────────

const verses = [
  {
    n: "१",
    lines: [
      "देवराजसेव्यमानपावनांघ्रिपङ्कजं व्यालयज्ञसूत्रमिन्दुशेखरं कृपाकरम् ।",
      "नारदादियोगिवृन्दवन्दितं दिगंबरं काशिकापुराधिनाथकालभैरवं भजे ॥ १ ॥",
    ],
  },
  {
    n: "२",
    lines: [
      "भानुकोटिभास्वरं भवाब्धितारकं परं नीलकण्ठमीप्सितार्थदायकं त्रिलोचनम् ।",
      "कालकालमंबुजाक्षमक्षशूलमक्षरं काशिकापुराधिनाथकालभैरवं भजे ॥ २ ॥",
    ],
  },
  {
    n: "३",
    lines: [
      "शूलटंकपाशदण्डपाणिमादिकारणं श्यामकायमादिदेवमक्षरं निरामयम् ।",
      "भीमविक्रमं प्रभुं विचित्रताण्डवप्रियं काशिकापुराधिनाथकालभैरवं भजे ॥ ३ ॥",
    ],
  },
  {
    n: "४",
    lines: [
      "भुक्तिमुक्तिदायकं प्रशस्तचारुविग्रहं भक्तवत्सलं स्थितं समस्तलोकविग्रहम् ।",
      "विनिक्वणन्मनोज्ञहेमकिङ्किणीलसत्कटिं काशिकापुराधिनाथकालभैरवं भजे ॥ ४ ॥",
    ],
  },
  {
    n: "५",
    lines: [
      "धर्मसेतुपालकं त्वधर्ममार्गनाशनं कर्मपाशमोचकं सुशर्मधायकं विभुम् ।",
      "स्वर्णवर्णशेषपाशशोभितांगमण्डलं काशिकापुराधिनाथकालभैरवं भजे ॥ ५ ॥",
    ],
  },
  {
    n: "६",
    lines: [
      "रत्नपादुकाप्रभाभिरामपादयुग्मकं नित्यमद्वितीयमिष्टदैवतं निरंजनम् ।",
      "मृत्युदर्पनाशनं करालदंष्ट्रमोक्षणं काशिकापुराधिनाथकालभैरवं भजे ॥ ६ ॥",
    ],
  },
  {
    n: "७",
    lines: [
      "अट्टहासभिन्नपद्मजाण्डकोशसंततिं दृष्टिपात्तनष्टपापजालमुग्रशासनम् ।",
      "अष्टसिद्धिदायकं कपालमालिकाधरं काशिकापुराधिनाथकालभैरवं भजे ॥ ७ ॥",
    ],
  },
  {
    n: "८",
    lines: [
      "भूतसंघनायकं विशालकीर्तिदायकं काशिवासलोकपुण्यपापशोधकं विभुम् ।",
      "नीतिमार्गकोविदं पुरातनं जगत्पतिं काशिकापुराधिनाथकालभैरवं भजे ॥ ८ ॥",
    ],
  },
];

const phalaShruti = [
  "कालभैरवाष्टकं पठंति ये मनोहरं ज्ञानमुक्तिसाधनं विचित्रपुण्यवर्धनम् ।",
  "शोकमोहदैन्यलोभकोपतापनाशनं प्रयान्ति कालभैरवांघ्रिसन्निधिं नरा ध्रुवम् ॥",
];

const deva = { fontFamily: "var(--font-sahitya)" };

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function VerseCard({ label, lines }) {
  return (
    <div className="gs-fade flex flex-col gap-4 bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
      <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">{label}</span>
      <div className="flex flex-col gap-2" style={deva} lang="sa">
        {lines.map((line, i) => (
          <p key={i} className="text-base md:text-lg leading-8 text-black">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono">
      <Link href="/" className="flex items-center gap-1 hover:text-zinc-700 transition-colors">
        <RiArrowLeftLine />
        Home
      </Link>
      <span>/</span>
      <span className="text-zinc-600">Kaal Bhairav Ashtak</span>
    </div>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function KaalBhairavAshtak() {
  const containerRef = useRef(null);

  useEffect(() => {
    const els = containerRef.current.querySelectorAll(".gs-fade");
    gsap.fromTo(
      els,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }
    );
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center relative z-10 pb-24">
      <main ref={containerRef} className="flex flex-1 w-full max-w-2xl flex-col gap-10 py-24 pb-0 px-4 md:px-8">

        <Image alt="WRIKSH" src="/logo-black.svg" width={100} height={20} priority className="gs-fade" />

        <div className="gs-fade"><Breadcrumb /></div>

        {/* Header */}
        <div className="gs-fade flex flex-col gap-4">
          <h1 className="text-3xl tracking-tight text-black">
            Kaal Bhairav Ashtak{" "}
            <span className="text-xl" style={deva}>
              (काल भैरव अष्टक)
            </span>
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600">
            Eight verses in praise of Kaal Bhairav, the lord of Kashi.
          </p>
        </div>

        <div className="gs-fade h-px w-12 bg-zinc-300" />

        <p className="gs-fade text-center text-lg text-zinc-600" style={deva} lang="sa">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Verses */}
        <div className="flex flex-col gap-5">
          {verses.map((v, i) => (
            <VerseCard key={v.n} label={`Verse ${String(i + 1).padStart(2, "0")}`} lines={v.lines} />
          ))}
        </div>

        <div className="gs-fade h-px w-12 bg-zinc-300" />

        {/* Phala Shruti */}
        <VerseCard label={<span style={deva}>॥ फल श्रुति ॥</span>} lines={phalaShruti} />

        <div className="gs-fade flex flex-col gap-3 items-center text-center">
          <p className="text-lg text-zinc-600" style={deva} lang="sa">
            ॥ इति कालभैरवाष्टकम् संपूर्णम् ॥
          </p>
          <p className="text-xs uppercase tracking-widest text-zinc-400 font-mono">
            Courtesy — <span style={deva} className="normal-case tracking-normal text-sm">स्वामी ज्ञान आभूषण</span>
          </p>
        </div>

      </main>
    </div>
  );
}
