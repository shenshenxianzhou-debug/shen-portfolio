import { useEffect, useRef, useState } from "react";
import { SlideControls, useCarousel, pad } from "./Carousel";
import { deskStills, skills, software, works } from "./content";
import { asset } from "./asset";
import { usePrefersReducedMotion } from "./ui";
import { Link } from "./router";
import { Arrow, Contact } from "./SiteHeader";

const experience = [
  {
    id: "nantang",
    period: "2021.07 – 至今",
    company: "四川荟东方餐饮集团有限公司（南堂馆）",
    role: "摄影摄像师",
    body: "负责 14 家门店、200 余道菜品的主视觉与视频拍摄，统一品牌影像风格。主导两支十五周年宣传片，从分镜到剪辑调色独立完成，参与集团纪录片拍摄。",
  },
  {
    id: "hotel",
    period: "2020.07 – 2021.07",
    company: "成都七一世外桃源酒店管理有限公司",
    role: "企划专员",
    body: "拍摄、制作酒店产品图和短视频，负责活动文案与新媒体运营。",
  },
  {
    id: "vr",
    period: "2017.06 – 2020.01",
    company: "未来之窗科技有限公司",
    role: "摄影摄像",
    body: "拍摄和制作酒店 VR 全景图，发布至百度地图、携程和飞猪。",
  },
];

const directions = [
  {
    name: "美食摄影",
    en: "Food photography",
    still: "food-set",
    video: true,
    title: "留住刚出锅的那一刻",
    note: "红盘、花椒和金黄的乳鸽。让光落在表皮上，拍出刚出锅的酥脆。",
    cover: "gongjiao-ruge",
    to: "/work/photo/gongjiao-ruge",
    cta: "看贡椒乳鸽",
  },
  {
    name: "导演策划",
    en: "Film direction",
    still: "rimlight",
    video: true,
    title: "跟着厨师的手走",
    note: "从磨青花椒到端上桌，把一道菜的工序拆成分镜，拍下手艺和做菜的人。",
    cover: "shougong-mo-qinghuajiao",
    to: "/portfolio#scenes",
    cta: "看后厨现场",
  },
  {
    name: "剪辑调色",
    en: "Post-production",
    still: "davinci/02-side",
    video: false,
    title: "让火候留在颜色里",
    note: "在达芬奇里剪辑、调色，保留食材与灶火的层次，输出 4K HDR 影片。",
    cover: "lianzi-haishen-penhuo",
    to: "/portfolio#films",
    cta: "看影片",
  },
];

function MotionPortrait({ scene }: { scene: (typeof directions)[number] }) {
  const reduce = usePrefersReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(reduce);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const path = asset(`assets/character/${scene.still}`);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [scene]);
  useEffect(() => setPaused(reduce), [reduce]);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (paused || !visible) el.pause();
    else el.play().catch(() => setPlaying(false));
  }, [scene, paused, visible]);

  return (
    <div className="motion-scene" data-scene={scene.still}>
      <div className="motion-image" key={scene.still}>
        <img src={path + ".jpg"} alt="沈现周的数字形象" fetchPriority="high" />
        {scene.video && (
          <video
            ref={video}
            src={path + ".mp4"}
            poster={path + ".jpg"}
            preload="none"
            playsInline
            muted
            loop
            aria-hidden
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        )}
      </div>
      {scene.video && (
        <button
          className="motion-toggle"
          aria-label={playing ? "暂停人物动画" : "播放人物动画"}
          onClick={() => {
            if (playing) setPaused(true);
            else {
              setPaused(false);
              video.current?.play().catch(() => setPlaying(false));
            }
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
            <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1 11 6 2 11Z"} />
          </svg>
          {playing ? "暂停" : "播放"}
        </button>
      )}
    </div>
  );
}

function ProfileHero() {
  const { index, select, swipe } = useCarousel(directions.length);
  const focus = directions[index];
  const cover = works.find((work) => work.id === focus.cover)?.images[0];
  return (
    <section className="profile-hero" {...swipe}>
      <MotionPortrait scene={focus} />
      <div className="profile-copy">
        <p className="eyebrow">
          关于我 <span>/</span> BEHIND THE LENS
        </p>
        <h1>
          沈现周<em>Shen Xianzhou.</em>
        </h1>
        <p className="intro">
          我是灵活的左撇子，一名常驻成都的美食摄影师与导演。
          <br />
          我拍餐桌上的川菜，也拍后厨里的手艺。
        </p>
        <div className="direction-switch" role="group" aria-label="创作方向">
          {directions.map((dir, n) => (
            <button key={dir.name} aria-pressed={index === n} onClick={() => select(n)}>
              {dir.name}
              <sup>{pad(n + 1)}</sup>
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <Link key={focus.name} className="case" to={focus.to}>
            <div>
              <small>{focus.en}</small>
              <h2>{focus.title}</h2>
              <p>{focus.note}</p>
              <span>
                {focus.cta} <Arrow direction="out" />
              </span>
            </div>
            {cover && <img src={cover.thumbWebp} alt={cover.title} />}
          </Link>
        </div>
        <div className="profile-meta">
          <span>33 岁　/　成都 · 中国</span>
          <a href="#studio">
            走进工作室 <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

const stages = [
  {
    name: "分镜策划",
    body: "动筷子之前，先跟主厨聊聊这道菜。什么时刻最值得拍？是掀开蒸笼，还是热油浇上青花椒的那一秒？",
  },
  {
    name: "拍摄现场",
    body: "用 Sony A7M4 拍摄菜品与后厨。先把光线和机位定好，等厨师起锅，热气最足的几秒就能留给快门。",
  },
  {
    name: "影片剪辑",
    body: "把备菜、烹饪和上桌串成一段故事。切菜的刀声、爆炒的油响，都可以成为镜头之间的节拍。",
  },
  {
    name: "色彩调整",
    body: "从屏幕上的示波器回到盘子里的颜色。校正白平衡，再微调红油、青椒与瓷器的明暗和饱和度。",
  },
];

function Studio() {
  const { index, move, select } = useCarousel(stages.length);
  const drag = useRef<number | null>(null);
  const dragged = useRef(false);
  return (
    <section className="studio wrap" id="studio" aria-label="工作室">
      <div className="studio-copy">
        <p className="eyebrow">
          创作过程 <span>/</span> IN THE STUDIO
        </p>
        <h2>
          从分镜到成片<em>Behind the scenes.</em>
        </h2>
        <SlideControls index={index} count={stages.length} move={move} />
        <div aria-live="polite" className="stage-info" key={index}>
          <h3>{stages[index].name}</h3>
          <p>{stages[index].body}</p>
        </div>
      </div>
      <div className="stage-gallery">
        <div
          className="deck"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = e.clientX;
            dragged.current = false;
            (e.target as Element).setPointerCapture(e.pointerId);
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          onPointerUp={(e) => {
            if (drag.current === null || !e.isPrimary) return;
            const dx = e.clientX - drag.current;
            drag.current = null;
            if (Math.abs(dx) < 40) return;
            dragged.current = true;
            move(dx > 0 ? -1 : 1);
          }}
        >
          {deskStills.map((still, i) => {
            const offset = (i - index + stages.length) % stages.length;
            return (
              <button
                key={still.id}
                data-position={offset}
                onClick={(e) => {
                  if (!dragged.current || e.detail === 0) move(offset || 1);
                }}
                aria-label={offset ? stages[i].name : "下一步"}
                tabIndex={offset ? -1 : 0}
              >
                <picture>
                  <source srcSet={still.webp} type="image/webp" />
                  <img
                    src={still.jpg}
                    alt={still.alt}
                    draggable="false"
                    width="864"
                    height="1152"
                    loading="lazy"
                  />
                </picture>
              </button>
            );
          })}
        </div>
        <div className="stage-thumbs">
          {deskStills.map((still, i) => (
            <button
              key={still.id}
              onClick={() => select(i)}
              aria-pressed={index === i}
              aria-label={stages[i].name}
            >
              <img src={still.webp} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Practice() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const tools = software.filter((s) => [s.zh, s.name, s.body].join(" ").toLowerCase().includes(q));
  const results = skills.filter((s) => [s.zh, s.en, s.body].join(" ").toLowerCase().includes(q));

  return (
    <section className="profile-section">
      <div className="section-heading">
        <h2>
          专业技能 <em>Expertise</em>
        </h2>
        <input
          type="search"
          className="find"
          aria-label="搜索技能或软件"
          placeholder="搜索技能或软件"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <ul className="expertise">
        {results.map((item) => (
          <li key={item.zh}>
            <h3>
              {item.zh} <em>{item.en}</em>
            </h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      {tools.length > 0 ? (
        <details className="software" open={q ? true : undefined}>
          <summary>
            常用软件 <em>Toolkit</em>
          </summary>
          <ul className="expertise">
            {tools.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </details>
      ) : (
        !results.length && <p role="status">没有匹配的技能或软件</p>
      )}
    </section>
  );
}

export function About() {
  return (
    <>
      <main className="profile">
        <ProfileHero />
        <Studio />
        <div className="wrap">
          <Practice />
          <section className="profile-section history">
            <h2>
              工作经历 <em>Experience</em>
            </h2>
            <dl className="metrics">
              <div>
                <dt>影像创作</dt>
                <dd>
                  9<small>年</small>
                </dd>
              </div>
              <div>
                <dt>服务门店</dt>
                <dd>
                  14<small>家</small>
                </dd>
              </div>
              <div>
                <dt>拍摄菜品</dt>
                <dd>
                  200<sup>+</sup>
                  <small>道</small>
                </dd>
              </div>
            </dl>
            <ol>
              {experience.map((job) => (
                <li key={job.id}>
                  <div>
                    {job.period} <span>{job.role}</span>
                  </div>
                  <h3>{job.company}</h3>
                  <p>{job.body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="profile-section history">
            <h2>
              教育背景 <em>Education</em>
            </h2>
            <div>
              <p>2015 – 2017</p>
              <h3>宜宾学院</h3>
              <p>物流管理 · 本科</p>
            </div>
          </section>
        </div>
      </main>
      <Contact />
    </>
  );
}
