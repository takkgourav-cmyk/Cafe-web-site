"use client";

import { useEffect, useRef } from "react";

const videos = [
  {
    title: "Cafe ambience reel",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3720061646909099255_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-925225.avif?v=1764924405",
  },
  {
    title: "Evening table mood",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3732381601918100166_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-4784c9.avif?v=1764924331",
  },
  {
    title: "Soft interior details",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3733070741324864119_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-6da933.avif?v=1764924277",
  },
  {
    title: "Pink rooftop feel",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3753396151148629870_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-ee2e57.avif?v=1764924139",
  },
  {
    title: "Celebration corner",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3737453362988215589_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-283666.avif?v=1764924214",
  },
  {
    title: "Dining setup reel",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3769338032139934664_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-20f6d8.avif?v=1764923916",
  },
  {
    title: "Cafe visit moment",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3774411313914214210_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-07ada7.avif?v=1764923861",
  },
  {
    title: "Interior motion",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3775860451767939384_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-7e6be7.avif?v=1764923809",
  },
  {
    title: "Table detail reel",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3776579378777089992_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-2aa808.avif?v=1764923735",
  },
  {
    title: "Cafe story",
    src: "https://videomedia.vizupcommerce.com/homesofrajasthan.myshopify.com/generated_gif/snip-reel-homesofrajasthan.myshopify.com-3561399248448860163_58773055271.mp4",
    poster: "https://cdn.shopify.com/s/files/1/0586/7451/1954/files/vizup-img-0b768a.avif?v=1764923640",
  },
];

export default function CafeVideoSection() {
  const sliderRef = useRef(null);

  function move(direction) {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const timer = setInterval(() => {
      const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 20;

      if (atEnd) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: 260, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="group bg-[#fff1f6] px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a40f49]">
              Cafe Videos
            </p>
            <h2 className="mt-4 text-4xl font-black text-[#32111f] sm:text-5xl">
              The Flamingo reels slider.
            </h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => move(-1)}
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#f1a9c5] bg-white px-5 text-sm font-black text-[#8a123e] opacity-0 transition hover:bg-[#ffd4e3] group-hover:opacity-100"
              aria-label="Previous videos"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#a40f49] px-5 text-sm font-black text-white opacity-0 shadow-lg shadow-[#a40f49]/20 transition hover:bg-[#7f0b38] group-hover:opacity-100"
              aria-label="Next videos"
            >
              Next
            </button>
          </div>
        </div>

        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => move(-1)}
            className="absolute left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-3xl font-black text-[#8a123e] opacity-0 shadow-lg transition hover:bg-[#ffd4e3] group-hover:opacity-100 md:flex"
            aria-label="Previous videos"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className="absolute right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-[#a40f49] text-3xl font-black text-white opacity-0 shadow-lg transition hover:bg-[#7f0b38] group-hover:opacity-100 md:flex"
            aria-label="Next videos"
          >
            ›
          </button>

          <div
            ref={sliderRef}
            className="no-scrollbar flex snap-x gap-5 overflow-x-auto scroll-smooth pb-1"
          >
            {videos.map((video) => (
              <article
                key={video.src}
                className="w-[220px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-[#f1a9c5] bg-white p-3 shadow-sm shadow-[#bf3c74]/10 sm:w-[245px]"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-[#32111f]">
                  <video
                    className="h-full w-full object-cover"
                    poster={video.poster}
                    src={video.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  >
                    <track kind="captions" />
                  </video>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4a112d]/90 to-transparent p-4 text-white">
                    <p className="text-sm font-black">{video.title}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
