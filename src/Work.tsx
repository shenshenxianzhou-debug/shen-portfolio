import { useState } from "react";
import { XINPIANCHANG } from "./asset";
import { films, works, categoryName, photoTitle } from "./content";
import { Link } from "./router";
import { Arrow, Contact } from "./SiteHeader";
import { Lightbox } from "./Lightbox";
import { pad } from "./Carousel";

export function WorkPage({ kind, id }: { kind: "photo" | "film"; id: string }) {
  const [zoom, setZoom] = useState<number | null>(null);
  const work = kind === "photo" && works.find((item) => item.id === id);
  const film = kind === "film" && films.find((item) => item.index === id);
  if (!work && !film) {
    return (
      <main className="wrap empty">
        <h1>找不到这件作品</h1>
        <Link to="/portfolio">返回作品集</Link>
      </main>
    );
  }
  const series = work
    ? works.filter((item) => item.category === work.category).map((item) => item.id)
    : films.map((item) => item.index);
  const index = series.indexOf(id);
  const suffix = work ? location.search + location.hash : "";
  const next = (dir: number) =>
    `/work/${kind}/${series[(index + dir + series.length) % series.length]}${suffix}`;

  return (
    <>
      <main className="wrap detail">
        <div className="work-nav">
          <Link to={film ? "/films" : "/portfolio" + suffix}>
            <Arrow direction="left" />
            {film ? "影片" : "摄影作品"}
          </Link>
          <span>
            {work ? categoryName(work) : "影片"}　{pad(index + 1)} / {pad(series.length)}
          </span>
          <div>
            <Link to={next(-1)} aria-label="上一组">
              <Arrow direction="left" />
            </Link>
            <Link to={next(1)} aria-label="下一组">
              <Arrow />
            </Link>
          </div>
        </div>
        {work && (
          <>
            <h1>{photoTitle(work)}</h1>
            {work.images.map((image, i) => (
              <figure key={image.slug}>
                <button aria-label={`放大${image.title}`} onClick={() => setZoom(i)}>
                  <img
                    src={image.full}
                    alt={image.title}
                    width={image.width}
                    height={image.height}
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                </button>
                {work.images.length > 1 && (
                  <figcaption>
                    {pad(i + 1)}　{image.title}
                  </figcaption>
                )}
              </figure>
            ))}
            <Lightbox
              index={zoom}
              onChange={setZoom}
              collection={work.images.map((img) => ({
                src: img.full,
                thumb: img.thumbWebp,
                alt: img.title,
              }))}
            />
          </>
        )}
        {film && (
          <div className="film-detail">
            <img src={film.cover} alt="" />
            <p className="eyebrow">新片场 / {film.id}</p>
            <h1>影片 {film.index}</h1>
            <a className="filled" href={film.href} target="_blank" rel="noreferrer">
              在新片场观看 <Arrow direction="out" />
            </a>
            <a href={XINPIANCHANG} target="_blank" rel="noreferrer">
              作者主页
            </a>
          </div>
        )}
        <Link className="text-cta" to={next(1)}>
          下一组作品 <Arrow />
        </Link>
      </main>
      <Contact />
    </>
  );
}
