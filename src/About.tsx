import { useEffect, useRef, useState } from "react";
import { asset } from "./asset";
import { software, workById } from "./content";
import { Lightbox } from "./Lightbox";
import { Link } from "./router";
import { Arrow, Contact, ResumeLink } from "./SiteHeader";
import { usePrefersReducedMotion } from "./ui";

const experience = [
  {
    period: "2021.07 — 至今",
    company: "四川荟东方餐饮集团有限公司",
    role: "摄影摄像师",
    body: [
      "为南堂馆等品牌拍摄新店菜单、时令菜品和套餐，覆盖 14 家门店、200 余道菜品。照片用于门店点餐、大众点评和抖音来客。",
      "主导两支十五周年宣传片，独立完成策划、分镜、拍摄、剪辑和调色。参与集团纪录片拍摄，策划二十四节气内容，跟拍开业、上新和周年庆。",
    ],
  },
  {
    period: "2020.07 — 2021.07",
    company: "成都七一世外桃源酒店管理有限公司",
    role: "企划专员",
    body: ["拍摄酒店产品图和短视频，撰写活动文案，负责新媒体运营。"],
  },
  {
    period: "2017.06 — 2020.01",
    company: "未来之窗科技有限公司",
    role: "摄影摄像",
    body: ["拍摄、制作酒店 VR 全景图，发布至百度地图、携程和飞猪。"],
  },
];

function Portrait() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(reduced);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => setPaused(reduced), [reduced]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (paused || !visible) el.pause();
    else el.play().catch(() => setPlaying(false));
  }, [paused, visible]);
  return (
    <figure className="portrait">
      <img
        src={asset("assets/character/hero-camera.jpg")}
        alt="沈现周手持相机的数字形象"
        fetchPriority="high"
      />
      {!failed && (
        <video
          ref={ref}
          src={asset("assets/character/hero-camera.mp4")}
          preload="none"
          playsInline
          loop
          muted
          aria-hidden
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>数字肖像</figcaption>
      {!failed && (
        <button
          type="button"
          aria-label={playing ? "暂停人物动画" : "播放人物动画"}
          onClick={() => {
            if (playing) setPaused(true);
            else {
              setPaused(false);
              ref.current?.play().catch(() => setPlaying(false));
            }
          }}
        >
          <svg viewBox="0 0 12 12" width="13" height="13" fill="currentColor" aria-hidden>
            <path d={playing ? "M2 1h2.5v10H2zM7.5 1H10v10H7.5z" : "M2 1 11 6 2 11Z"} />
          </svg>
        </button>
      )}
    </figure>
  );
}

function Introduction() {
  return (
    <section className="intro wrap">
      <Portrait />
      <div className="intro-text">
        <p className="folio">
          关于我 <i /> About
        </p>
        <h1>
          沈现周<em>Shen Xianzhou</em>
        </h1>
        <p className="occupation">
          美食摄影师 · 影像编导 <span>成都</span>
        </p>
        <div className="intro-body">
          <p>我拍川菜，也拍做川菜的人。</p>
          <p>
            我从拍酒店全景入行，做影像已有九年。2021 年加入四川荟东方餐饮集团后，我为南堂馆等品牌的 14
            家门店拍摄了 200 余道菜品。
          </p>
          <p>
            除了菜单和新品摄影，我也为品牌拍影片。两支十五周年宣传片，从写分镜、现场拍摄到剪辑调色，都由我独立完成。
          </p>
        </div>
        <div className="actions">
          <Link to="/contact" className="filled">
            聊聊拍摄 <Arrow direction="out" />
          </Link>
          <a className="under" href="#experience">
            查看履历 <Arrow direction="down" />
          </a>
        </div>
      </div>
    </section>
  );
}

const dough = workById("laomian-kaihua-process")!;
const story = [dough.images[0], dough.images[1], workById("laomian-kaihua-mantou")!.images[0]];
const captions = ["发面", "揉面", "出笼"];

const storyPhotos = story.map((img, i) => ({ src: img.full, thumb: img.thumbWebp, alt: captions[i] }));

function PhotoStory() {
  const [zoom, setZoom] = useState<number | null>(null);

  return (
    <section id="studio" className="story">
      <div className="wrap">
        <div className="story-heading">
          <div>
            <p className="folio">
              拍摄手记 <i /> Field notes
            </p>
            <h2>一笼老面馒头</h2>
          </div>
          <p>
            热气拍得出来，筋道怎么拍？这组三张，我把揭盖的瞬间留到最后。先看面团在指间拉出的细丝，再看师傅用掌根把面团压下去的力道。
          </p>
        </div>
        <div className="story-strip">
          {story.map((shot, i) => (
            <figure key={shot.slug}>
              <button onClick={() => setZoom(i)} aria-label={`放大照片 · ${captions[i]}`}>
                <img src={shot.thumbWebp} alt={shot.title} loading="lazy" />
              </button>
              <figcaption>
                <span>0{i + 1}</span>
                {captions[i]}
              </figcaption>
            </figure>
          ))}
        </div>
        <Link to="/portfolio#scenes" className="under">
          更多后厨纪实 <Arrow />
        </Link>
      </div>
      <Lightbox index={zoom} onChange={setZoom} collection={storyPhotos} />
    </section>
  );
}

function Experience() {
  return (
    <section className="wrap career" id="experience">
      <div className="career-head">
        <p className="folio">
          履历 <i /> Résumé
        </p>
        <h2>工作经历</h2>
        <ResumeLink />
      </div>
      <div>
        <ol>
          {experience.map((job) => (
            <li key={job.company}>
              <div className="job-meta">
                <span>{job.period}</span>
                {job.role}
              </div>
              <h3>{job.company}</h3>
              {job.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </li>
          ))}
        </ol>
        <div className="education">
          <h3>教育背景</h3>
          <p>
            宜宾学院 · 物流管理本科 <span>2015 — 2017</span>
          </p>
        </div>
        <details>
          <summary>拍摄设备与后期工具</summary>
          <p>Sony A7M4 · 支持 4K HDR 交付</p>
          <dl>
            {software.map((tool) => (
              <div key={tool.name}>
                <dt>{tool.name}</dt>
                <dd>{tool.body}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}

export function About() {
  return (
    <>
      <main className="profile">
        <Introduction />
        <PhotoStory />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
