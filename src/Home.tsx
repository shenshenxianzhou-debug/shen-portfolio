import { useEffect, useRef } from "react";
import { SlideControls, useCarousel } from "./Carousel";
import { homeSlides, workById, categoryName, photoTitle } from "./content";
import { Link } from "./router";
import { Arrow } from "./SiteHeader";

export function HomePage() {
  const count = homeSlides.length;
  const { index, select, move, swipe } = useCarousel(count, true);
  const strip = useRef<HTMLDivElement>(null);
  const current = homeSlides[index];
  const work = workById(current.workId)!;
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const selected = el.children[index] as HTMLElement;
    el.scrollTo({ left: selected.offsetLeft - (el.clientWidth - selected.offsetWidth) / 2 });
  }, [index]);

  return (
    <main className="showcase" aria-roledescription="轮播" aria-label="精选作品" {...swipe}>
      {homeSlides.map((slide, i) => (
        <div
          key={slide.slug}
          className={`slide-photo${index === i ? " current" : ""}`}
          aria-hidden={index !== i}
        >
          <img
            draggable={false}
            src={slide.thumb}
            alt={slide.alt}
            fetchPriority={i === index ? "high" : "low"}
          />
          {i === index && (
            <img draggable={false} className="original" src={slide.full} alt="" decoding="async" />
          )}
        </div>
      ))}
      <div className="showcase-text">
        <p className="folio">
          成都 <i /> Food &amp; Film
        </p>
        <h1>沈现周</h1>
        <p className="identity">餐饮品牌影像编导 · 美食摄影师</p>
        <div className="actions">
          <Link className="under" to="/portfolio">
            摄影作品 <Arrow direction="out" />
          </Link>
          <Link className="under" to="/films">
            影片 <Arrow direction="out" />
          </Link>
        </div>
      </div>
      <div className="showcase-foot">
        <div className="current-caption">
          <SlideControls move={move} count={count} index={index} />
          <Link to={`/work/photo/${current.workId}`} key={current.slug} aria-live="polite">
            <span>{categoryName(work)} · </span>
            {photoTitle(work)} <Arrow direction="out" />
          </Link>
        </div>
        <div className="filmstrip" ref={strip} onTouchStart={(e) => e.stopPropagation()}>
          {homeSlides.map((slide, i) => (
            <button
              key={slide.slug}
              onClick={() => select(i)}
              aria-label={`查看${slide.title}`}
              aria-pressed={index === i}
            >
              <img draggable={false} src={slide.thumb} alt="" />
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
