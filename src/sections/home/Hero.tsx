import Image from "next/image";
import MyPhoto from "@/assets/images/photo.webp";

const Hero = () => {
  return (
    <section className="px-gutter grid items-center gap-6 pb-12 pt-3.5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:pb-[72px] md:pt-10 lg:min-h-[calc(min(100vh,800px)-96px)] lg:pb-10 lg:pt-0">
      <div>
        <h1 className="max-w-[19em] text-pretty text-[clamp(32px,9.4vw,42px)] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[clamp(32px,5.2vw,48px)]">
          I’m Alfonsus, a software engineer at Traveloka in Jakarta.
        </h1>
        <p className="mt-6 max-w-[34em] text-[clamp(17px,1.4vw,19px)]">
          I build <strong>web and mobile products</strong> with React, Next.js
          and TypeScript, from customer-facing features to internal tools. My
          experience spans travel, logistics, gaming and education, with a focus
          on software that is fast, reliable and well tested.
        </p>
      </div>
      <Image
        src={MyPhoto}
        alt="Alfonsus sitting in front of Prambanan temple"
        sizes="(min-width: 1328px) 400px, (min-width: 768px) 33vw, 100vw"
        className="aspect-square w-full rounded-md object-cover max-md:order-first md:ml-auto md:aspect-[3/4] md:max-w-[400px]"
        placeholder="blur"
        priority
        fetchPriority="high"
      />
    </section>
  );
};

export default Hero;
