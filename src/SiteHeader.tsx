import { useEffect, useRef, useState } from "react";
import { asset, EMAIL, MAILTO, XINPIANCHANG } from "./asset";
import { socials } from "./content";
import { Link } from "./router";

const nav = [
  { to: "/", label: "首页" },
  { to: "/portfolio", label: "摄影作品" },
  { to: "/films", label: "影片" },
  { to: "/about", label: "关于我" },
];

export function Arrow({ direction = "right" }: { direction?: "right" | "left" | "up" | "out" | "down" }) {
  return (
    <svg
      className={`arrow ${direction}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      aria-hidden
    >
      <path d="M2 12h19m-7-7 7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <Link to="/" className="brand">
      <span aria-hidden>沈</span>
      灵活的左撇子
    </Link>
  );
}

export function SiteHeader({ path }: { path: string }) {
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("theme") !== "dark";
    } catch {
      return true;
    }
  });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  function changeTheme() {
    setLight(!light);
    try {
      localStorage.setItem("theme", light ? "dark" : "light");
    } catch {
      /* Storage can be disabled. */
    }
  }
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        menu.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header
      className={`masthead${path === "/" ? " over-photo" : ""}${open ? " expanded" : ""}${scrolled ? " scrolled" : ""}`}
    >
      <div className="mast-inner">
        <Brand />
        <nav aria-label="主导航" id="main-nav">
          {nav.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={
                path === to ||
                (path.startsWith("/work/photo/") && to === "/portfolio") ||
                (path.startsWith("/work/film/") && to === "/films")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mast-actions">
          <button
            className="theme-switch"
            aria-label={light ? "切换到深色" : "切换到浅色"}
            onClick={changeTheme}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden
            >
              {light ? (
                <path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z" />
              ) : (
                <>
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.3 2.3m11.4 11.4L20 20M4 20l2.3-2.3M17.7 6.3 20 4" />
                </>
              )}
            </svg>
          </button>
          <Link
            className="contact-link"
            aria-current={path === "/contact" ? "page" : undefined}
            to="/contact"
          >
            联系我 <Arrow direction="out" />
          </Link>
          <button
            ref={menu}
            className="mobile-menu"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-controls="main-nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && <button aria-label="收起导航" className="menu-shade" onClick={() => setOpen(false)} />}
    </header>
  );
}

function CopyContact({ label, value }: { label: string; value: string }) {
  const [status, setStatus] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("已复制");
    } catch {
      setStatus("请手动复制");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 2000);
  };
  return (
    <li>
      <div>
        {label}
        <span role="status">{status}</span>
      </div>
      {value === EMAIL ? <a href={MAILTO}>{value}</a> : <span>{value}</span>}
      <button onClick={copy} aria-label={`复制${label}`}>
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M5 16H4V3h12v2" />
        </svg>
      </button>
    </li>
  );
}

export function ResumeLink() {
  return (
    <a className="under" href={asset("shen-xianzhou.pdf")} download="沈现周-餐饮品牌影像编导与美食摄影师.pdf">
      下载履历 <span>PDF</span>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.6"
        aria-hidden
      >
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6" />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <div className="endline wrap">
      <span>© 沈现周 · 灵活的左撇子</span>
      <a href={XINPIANCHANG} target="_blank" rel="noreferrer">
        新片场 <Arrow direction="out" />
      </a>
      <button onClick={() => window.scrollTo({ top: 0 })}>
        回到顶部 <Arrow direction="up" />
      </button>
    </div>
  );
}

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap closing">
        <div>
          <h2>联系沈现周</h2>
          <p>成都 · 美食摄影与品牌影像</p>
        </div>
        <div className="actions">
          <Link className="under" to="/contact">
            项目合作 <Arrow direction="out" />
          </Link>
          <Link className="under" to="/contact#jobs">
            职位沟通 <Arrow direction="out" />
          </Link>
        </div>
      </div>
      <Footer />
    </footer>
  );
}

const topics = [
  {
    title: "项目合作",
    heading: "聊聊你的拍摄计划",
    description:
      "可委托整支影片，也可以单独合作摄影、导演、剪辑或调色。来信时，告诉我拍摄地点、期望日期和画面的用途，方便一起确定拍摄范围。",
    rows: [
      ["菜品与饮品摄影", "新店菜单、时令上新、套餐和品牌主视觉"],
      ["后厨与活动纪实", "厨师手艺、新品发布、开业和周年庆"],
      ["品牌影片与短视频", "宣传片、节气短片、剪辑调色与 4K HDR 交付"],
    ],
    email: "拍摄合作咨询",
    body: "沈现周，你好！\n\n品牌与项目\n拍摄地点与日期\n菜品数量或影片时长\n发布渠道与交付时间\n预算范围\n联系方式",
    cta: "写邮件聊项目",
  },
  {
    title: "职位沟通",
    heading: "聊聊团队和岗位",
    description:
      "我的工作横跨摄影、编导和后期，熟悉餐饮连锁品牌和酒店的内容制作。欢迎介绍你的团队、工作地点，以及这个岗位最重要的任务。",
    rows: [
      ["摄影摄像", "菜品主视觉、门店菜单、活动跟拍与酒店产品摄影"],
      ["影像编导", "品牌宣传片的策划、分镜、现场拍摄和成片制作"],
      ["内容运营", "成都南堂馆视频号的独立策划、制作与发布"],
    ],
    email: "职位沟通",
    body: "沈现周，你好！\n\n公司与岗位\n工作地点\n岗位职责\n沟通时间与联系方式",
    cta: "发送职位信息",
  },
];

export function ContactPage() {
  const [jobs, setJobs] = useState(() => location.hash === "#jobs");
  useEffect(() => {
    const sync = () => setJobs(location.hash === "#jobs");
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const topic = topics[Number(jobs)];
  return (
    <>
      <main className="wrap inquiry">
        <div className="page-lead">
          <h1>
            联系我 <em>Contact</em>
          </h1>
        </div>
        <div className="contact-columns">
          <section>
            <div className="topic" role="group" aria-label="联系目的">
              {topics.map((item, i) => (
                <button
                  key={item.title}
                  aria-pressed={i === Number(jobs)}
                  onClick={() => {
                    setJobs(i === 1);
                    history.replaceState(null, "", location.pathname + (i === 1 ? "#jobs" : ""));
                  }}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <div className="request" key={topic.title} aria-live="polite">
              <h2>{topic.heading}</h2>
              <p>{topic.description}</p>
              <dl>
                {topic.rows.map(([role, note]) => (
                  <div key={role}>
                    <dt>{role}</dt>
                    <dd>{note}</dd>
                  </div>
                ))}
              </dl>
              <div className="actions">
                <a
                  className="filled"
                  href={
                    MAILTO +
                    "?subject=" +
                    encodeURIComponent(topic.email) +
                    "&body=" +
                    encodeURIComponent(topic.body)
                  }
                >
                  {topic.cta} <Arrow direction="out" />
                </a>
                {jobs ? (
                  <ResumeLink />
                ) : (
                  <Link to="/portfolio" className="under">
                    看摄影作品 <Arrow />
                  </Link>
                )}
              </div>
            </div>
          </section>
          <aside>
            <p className="folio">
              沈现周 <i /> Chengdu
            </p>
            <ul>
              <CopyContact label="微信" value={socials.find((s) => s.label === "微信")!.value} />
              <CopyContact label="邮箱" value={EMAIL} />
              {socials
                .filter((s) => s.label !== "微信")
                .map((s) => (
                  <CopyContact key={s.label} {...s} />
                ))}
            </ul>
          </aside>
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}
