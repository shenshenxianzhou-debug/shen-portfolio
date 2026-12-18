import { useEffect, useRef } from "react";
import { SlideControls, useCarousel } from "./Carousel";
import { homeSlides } from "./content";
import { Link } from "./router";
import { Arrow } from "./SiteHeader";

const categories = { 菜品: "美食摄影", 场景: "场景摄影", 饮品: "饮品摄影" };
const captions: Record<string, [string, string]> = {
  "gongjiao-ruge": ["贡椒乳鸽", "Peppercorn Squab"],
  "qinaide-waizuiwa": ["亲爱的歪嘴蛙", "Bullfrog with Green Peppers"],
  "xiaoguan-tese-jihe": ["小馆家宴", "A Sichuan Feast"],
  "qiaoshi-fangyu-yulazi": ["鱼辣子", "A Chef’s Hands"],
  "shougong-mo-qinghuajiao": ["手磨青花椒", "Stone-ground Peppercorns"],
  yinghua: ["樱花", "Cherry Blossom"],
  "chunsun-chaorou": ["春笋炒肉", "Spring Bamboo Shoots"],
  "lianzi-haishen-penhuo": ["莲子海参", "Sea Cucumber & Lotus Seeds"],
  "laochengdu-fagao": ["老成都发糕", "Chengdu Rice Cakes"],
  "qingjiao-maoxuewang": ["青椒毛血旺", "Sichuan Green Pepper Stew"],
  "huajiao-yanju-diwangxie": ["盐焗帝王蟹", "Salt-baked King Crab"],
  sixiaolong: ["四小笼", "Four Bamboo Steamers"],
};

export function HomePage() {
  const count = homeSlides.length;
  const { index, select, move, swipe } = useCarousel(count, true);
  const strip = useRef<HTMLDivElement>(null);
  const current = homeSlides[index];
  const [title, subtitle] = captions[current.workId] ?? [current.title, ""];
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
        <div key={current.slug} className="slide-title" aria-live="polite">
          <p className="eyebrow">
            {categories[current.category]} <span>/</span> SELECTED WORKS
          </p>
          <h1>{title}</h1>
          <p className="script">{subtitle}</p>
        </div>
        <Link className="view-work filled" to={`/work/photo/${current.workId}`}>
          查看作品 <Arrow direction="out" />
        </Link>
        <Link className="home-about" to="/about">
          关于沈现周 <Arrow />
        </Link>
      </div>
      <div className="showcase-foot">
        <SlideControls move={move} count={count} index={index} />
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
