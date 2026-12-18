import { useEffect, useRef, useState } from "react";
import { EMAIL, MAILTO, XINPIANCHANG } from "./asset";
import { socials } from "./content";
import { Link } from "./router";

const nav = [
  { to: "/", label: "首页" },
  { to: "/portfolio", label: "作品集" },
  { to: "/about", label: "关于我" },
];

export function Arrow({ direction = "right" }: { direction?: "right" | "left" | "up" | "out" }) {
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
      return localStorage.getItem("theme") === "light";
    } catch {
      return false;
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
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      /* Storage can be disabled. */
    }
  }, [light]);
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
      className={`masthead${path === "/" || path === "/about" ? " over-photo" : ""}${open ? " expanded" : ""}${scrolled ? " scrolled" : ""}`}
    >
      <div className="mast-inner">
        <Brand />
        <nav aria-label="主导航" id="main-nav">
          {nav.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={
                path === to || (path.startsWith("/work/") && to === "/portfolio") ? "page" : undefined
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
            onClick={() => setLight(!light)}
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
          <Link className="contact-link" to="/about#contact">
            联系合作 <Arrow direction="out" />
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

export function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="wrap">
        <div className="contact-lead">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>聊聊你的项目</h2>
          </div>
          <div className="inquiry">
            <a className="filled" href={MAILTO}>
              写邮件 <Arrow direction="out" />
            </a>
            <div>
              <a href={`${MAILTO}?subject=整案合作咨询`}>整案合作</a>
              <a href={`${MAILTO}?subject=单项服务咨询`}>单项服务</a>
            </div>
          </div>
        </div>
        <ul>
          {socials.map((item) => (
            <CopyContact key={item.label} {...item} />
          ))}
          <CopyContact label="邮箱" value={EMAIL} />
        </ul>
        <div className="endline">
          <span>© 沈现周 · 灵活的左撇子</span>
          <a href={XINPIANCHANG} target="_blank" rel="noreferrer">
            新片场 <Arrow direction="out" />
          </a>
          <button onClick={() => window.scrollTo({ top: 0 })}>
            回到顶部 <Arrow direction="up" />
          </button>
        </div>
      </div>
    </footer>
  );
}
