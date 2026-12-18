import { useEffect, useState } from "react";
import { collectionSections, films, works } from "./content";
import { Link } from "./router";
import { Arrow, Contact } from "./SiteHeader";

const filters = [{ id: "all", category: "全部" }, ...collectionSections, { id: "films", category: "影片" }];

const items = [
  ...works.map((work) => ({
    category: work.category,
    title: work.title,
    tags: work.allTitles,
    to: `/work/photo/${work.id}`,
    cover: work.images[0].thumbWebp,
    count: work.images.length,
  })),
  ...films.map((film) => ({
    category: "影片",
    title: `影片 ${film.index}`,
    tags: [film.id, "新片场"],
    to: `/work/film/${film.index}`,
    cover: film.cover,
    count: 0,
  })),
];

function readFilter() {
  return filters.find((filter) => "#" + filter.id === location.hash) ?? filters[0];
}

export function PortfolioPage() {
  const [active, setActive] = useState(readFilter);
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get("q") ?? "");
  useEffect(() => {
    const sync = () => {
      setActive(readFilter());
      setQuery(new URLSearchParams(location.search).get("q") ?? "");
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function update(filter: typeof active, text: string) {
    setQuery(text);
    setActive(filter);
    const search = text ? `?q=${encodeURIComponent(text)}` : "";
    history.replaceState(
      null,
      "",
      location.pathname + search + (filter.id === "all" ? "" : "#" + filter.id),
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const visible = items.filter(
    (item) =>
      (active.id === "all" || item.category === active.category) &&
      [item.title, item.category, ...item.tags]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <main className="wrap archive">
        <div className="section-heading">
          <h1>
            作品集 <em>Selected works.</em>
          </h1>
          <input
            type="search"
            className="find"
            value={query}
            aria-label="搜索作品"
            placeholder="搜索作品"
            onChange={(e) => update(active, e.target.value)}
          />
        </div>
        <div className="filters" role="group" aria-label="作品分类">
          {filters.map((filter) => (
            <button
              key={filter.id}
              aria-pressed={active.id === filter.id}
              onClick={() => update(filter, "")}
            >
              {filter.category}
              <sup>
                {filter.id === "all"
                  ? items.length
                  : items.filter((w) => w.category === filter.category).length}
              </sup>
            </button>
          ))}
        </div>
        {visible.length === 0 && (
          <div className="empty" role="status">
            没有匹配的作品
            <button className="text-cta" onClick={() => update(filters[0], "")}>
              查看全部 <Arrow />
            </button>
          </div>
        )}
        <ul className="work-grid">
          {visible.map((work, i) => (
            <li key={work.to}>
              <Link className="entry" to={work.to}>
                <div className="cover">
                  <img src={work.cover} alt="" loading={i < 6 ? "eager" : "lazy"} decoding="async" />
                  <span className="enter-mark">
                    <Arrow direction="out" />
                  </span>
                  {!work.count && (
                    <span className="play-mark" aria-hidden>
                      ▶
                    </span>
                  )}
                </div>
                <div className="entry-caption">
                  <h2>{work.title}</h2>
                  <span>
                    {work.category}
                    {work.count > 1 && ` · ${work.count} 张`}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Contact />
    </>
  );
}
