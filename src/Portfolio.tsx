import { useEffect, useState } from "react";
import { collectionSections, films, works, categoryName, photoTitle } from "./content";
import { Channel } from "./Channel";
import { XINPIANCHANG } from "./asset";
import { Link } from "./router";
import { Arrow, Contact } from "./SiteHeader";

// Interleave finished dishes, hands at work and drinks in the opening edit.
const edit = [
  "gongjiao-ruge",
  "shougong-mo-qinghuajiao",
  "siji-yutou",
  "gongbao-meigui-xiaqiu",
  "jiunian-baihe-lianzi-dun-xueli",
  "qiaoshi-fangyu-yulazi",
  "laomian-kaihua-mantou",
  "yinghua",
  "huajiao-yanju-diwangxie",
  "sancui",
  "xiaoguan-tese-jihe",
  "lianzi-haishen-penhuo",
];
const featured = edit.map((id) => works.find((work) => work.id === id)!);

const filters = [
  { id: "selected", title: "精选", items: featured },
  ...collectionSections.map((f) => ({
    id: f.id,
    title: f.category === "场景" ? "后厨纪实" : f.category,
    items: works.filter((work) => work.category === f.category),
  })),
  { id: "all", title: "全部", items: works },
];
function readFilter() {
  return filters.find((filter) => "#" + filter.id === location.hash) ?? filters[0];
}

const getQuery = () => new URLSearchParams(location.search).get("q") ?? "";

export function PortfolioPage() {
  const [active, setActive] = useState(readFilter);
  const [query, setQuery] = useState(getQuery);
  useEffect(() => {
    const sync = () => {
      setActive(readFilter());
      setQuery(getQuery());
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
      location.pathname + search + (filter.id === "selected" ? "" : "#" + filter.id),
    );
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const q = query.trim().toLowerCase();
  const visible = q
    ? works.filter((work) =>
        [work.title, photoTitle(work), work.category, categoryName(work), ...work.allTitles]
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
    : active.items;
  const back = location.search + location.hash;
  return (
    <>
      <main className="wrap archive">
        <div className="page-lead">
          <h1>
            摄影作品 <em>Photography</em>
          </h1>
          <input
            type="search"
            className="find"
            value={query}
            aria-label="搜索全部摄影作品"
            placeholder="搜索全部摄影作品"
            onChange={(e) => update(active, e.target.value)}
          />
        </div>
        <div className="filters" role="group" aria-label="作品分类">
          {filters.map((filter) => (
            <button
              key={filter.id}
              aria-pressed={!q && active.id === filter.id}
              onClick={() => update(filter, "")}
            >
              {filter.title}
              <sup>{filter.items.length}</sup>
            </button>
          ))}
        </div>
        {q && (
          <p role="status" className="result-count">
            找到 {visible.length} 组作品 <button onClick={() => update(active, "")}>清除搜索 ×</button>
          </p>
        )}
        {visible.length === 0 && <div className="empty">试试菜名或食材，比如「花椒」</div>}
        <ul className={"work-grid" + (!q && active.id === "selected" ? " curated" : "")}>
          {visible.map((work, i) => (
            <li key={work.id}>
              <Link className="entry" to={`/work/photo/${work.id}${back}`}>
                <div className="cover">
                  <img
                    src={work.images[0].thumbWebp}
                    alt=""
                    loading={i < 4 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="enter-mark">
                    <Arrow direction="out" />
                  </span>
                </div>
                <div className="entry-caption">
                  <h2>{photoTitle(work)}</h2>
                  <span>
                    {categoryName(work)}
                    {work.images.length > 1 && ` · ${work.images.length} 张`}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {!q && active.id !== "all" && (
          <button className="under view-all" onClick={() => update(filters[filters.length - 1], "")}>
            浏览全部 {works.length} 组摄影作品 <Arrow />
          </button>
        )}
      </main>
      <Contact />
    </>
  );
}

export function FilmPage() {
  return (
    <>
      <main className="wrap films">
        <div className="page-lead">
          <h1>
            影片 <em>Films</em>
          </h1>
          <a className="under" href="#screenings">新片场作品 <Arrow direction="down" /></a>
        </div>
        <Channel />
        <div className="page-lead film-external" id="screenings">
          <h2>新片场作品</h2>
          <a className="under" href={XINPIANCHANG} target="_blank" rel="noreferrer">
            新片场主页 <Arrow direction="out" />
          </a>
        </div>
        <ul className="film-list">
          {films.map((film) => (
            <li key={film.id}>
              <Link
                className="film-still"
                to={`/work/film/${film.index}`}
                aria-label={`影片 ${film.index} 详情`}
              >
                <img src={film.cover} alt="" />
                <span>Film {film.index}</span>
              </Link>
              <a className="play" href={film.href} target="_blank" rel="noreferrer">
                <span>
                  <svg width="14" height="14" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <path d="M2 1 11 6 2 11Z" />
                  </svg>
                  在新片场观看
                </span>
                <Arrow direction="out" />
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Contact />
    </>
  );
}
