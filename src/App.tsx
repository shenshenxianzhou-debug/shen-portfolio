import { useEffect } from "react";
import { About } from "./About";
import { HomePage } from "./Home";
import { PortfolioPage } from "./Portfolio";
import { usePath } from "./router";
import { SiteHeader } from "./SiteHeader";
import { WorkPage } from "./Work";
import "./pages.css";
import "./cv.css";

export default function App() {
  const path = usePath();
  const work = path.match(/^\/work\/(photo|film)\/([^/]+)$/);

  useEffect(() => {
    const title =
      path === "/about"
        ? "关于沈现周"
        : path === "/portfolio"
          ? "作品集"
          : document.querySelector("h1")?.textContent;
    document.title = path === "/" || !title ? "灵活的左撇子" : `${title} · 灵活的左撇子`;
    const anchor = window.location.hash;
    if (anchor === "#contact" || anchor === "#studio")
      document.getElementById(anchor.slice(1))?.scrollIntoView();
  }, [path]);

  return (
    <>
      <SiteHeader path={path} />
      {work ? (
        <WorkPage key={path} kind={work[1] as "photo" | "film"} id={decodeURIComponent(work[2])} />
      ) : path === "/about" ? (
        <About />
      ) : path === "/portfolio" ? (
        <PortfolioPage />
      ) : (
        <HomePage />
      )}
    </>
  );
}
