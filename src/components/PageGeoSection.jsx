import React from "react";
import Link from "next/link";

const PageGeoSection = ({ data }) => {
  if (!data) return null;

  return (
    <section className="w-full max-w-5xl mx-auto px-5 lg:px-10 py-14 space-y-12 font-aktiv text-casa-black">
      {/* Quick Facts Box */}
      <div className="rounded-2xl border border-casa-scarlet/20 bg-white/60 p-6 sm:p-8 shadow-xs">
        <h2 className="font-canela text-2xl sm:text-3xl text-casa-scarlet mb-6">
          {data.factsTitle}
        </h2>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-sm leading-relaxed">
          {data.facts.map((fact, idx) => (
            <div
              key={idx}
              className="border-b border-casa-scarlet/10 pb-4 last:border-b-0 md:last:border-b"
            >
              <dt className="text-xs uppercase tracking-widest font-medium text-casa-scarlet mb-1">
                {fact.label}
              </dt>
              <dd className="font-light text-casa-black/90">{fact.value}</dd>
            </div>
          ))}
        </dl>
        {data.disambiguation && (
          <p className="mt-6 pt-4 border-t border-casa-scarlet/15 text-xs sm:text-sm font-light italic text-casa-black/80">
            {data.disambiguation}
          </p>
        )}
      </div>

      {/* Visible Q&A Section */}
      <div className="space-y-6">
        <h2 className="font-canela text-2xl sm:text-3xl text-casa-black text-center">
          {data.faqTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.faqs.map((faq, idx) => (
            <article
              key={idx}
              className="rounded-xl border border-casa-scarlet/15 bg-white/50 p-5 sm:p-6"
            >
              <h3 className="font-canela text-lg sm:text-xl text-casa-scarlet leading-snug mb-2">
                {faq.question}
              </h3>
              <p className="text-sm leading-relaxed font-light text-casa-black/90">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Contextual Internal Navigation */}
      {data.links && data.links.length > 0 && (
        <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
          {data.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="tracking-[0.15em] text-[11px] font-medium uppercase py-2.5 px-5 transition-all duration-300 ease-in-out border border-casa-scarlet text-casa-scarlet hover:bg-casa-scarlet hover:text-casa-background rounded-full"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default PageGeoSection;
