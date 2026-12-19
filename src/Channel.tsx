import { useRef, useState } from "react";
import { asset } from "./asset";
import { Arrow } from "./SiteHeader";
import { useLockScroll } from "./ui";
import "./channel.css";

const code = asset("assets/nantang/channels.jpg");
const groups = ["精选", "品牌与门店", "时令食材", "人物", "节气与节日"];
// The shared code points to the official account, not to individual clips.
const shorts = [
  { id: "hotpot", title: "青椒鱼鲜火锅", group: 2 },
  { id: "lotus", title: "藕、芋与蟹", group: 3 },
  { id: "moon", title: "灯下有团圆", group: 4 },
  { id: "craft", title: "味道与匠心", group: 1 },
  { id: "opening", title: "天府三街店开业", group: 1 },
  { id: "anniversary", title: "南堂馆十四周年", group: 1 },
  { id: "pepper", title: "一株二荆条", group: 2 },
  { id: "mushroom", title: "祁连黄菇", group: 2 },
  { id: "field", title: "春日寻味", group: 3 },
  { id: "chef", title: "主厨与鱼鲜", group: 3 },
  { id: "winter", title: "冬至", group: 4 },
  { id: "spring", title: "春分", group: 4 },
];

export function Channel() {
  const [group, setGroup] = useState(0);
  const [selection, setSelection] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useLockScroll(selection !== null);
  const listed = group ? shorts.filter((s) => s.group === group) : shorts.slice(0, 4);
  function show(title = "") {
    setCopyStatus("");
    setSelection(title);
    dialog.current?.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText("成都南堂馆");
      setCopyStatus("已复制视频号名称");
    } catch {
      setCopyStatus("请在微信视频号搜索「成都南堂馆」");
    }
  }
  return (
    <section className="channel" aria-labelledby="channel-name">
      <div className="channel-lead">
        <div>
          <p className="folio">微信视频号 <i /> 2025 — 2026</p>
          <h2 id="channel-name">成都南堂馆</h2>
        </div>
        <p>我为南堂馆拍下二荆条上市的季节，也记录主厨的手艺和新店开张的日子。每条短片都由我独立完成，从构思、写脚本、汇报方案，到拍摄、剪辑、调色和发布。</p>
        <button className="channel-code" type="button" onClick={() => show()} aria-haspopup="dialog">
          <span><img src={code} alt="" /></span>
          微信扫码看正片
        </button>
      </div>
      <div className="channel-filters" role="group" aria-label="按主题查看视频号作品">
        {groups.map((name, index) => (
          <button type="button" key={name} aria-pressed={index === group} onClick={() => setGroup(index)}>{name}</button>
        ))}
      </div>
      <ul className="shorts" aria-label={groups[group] + "短片"}>
        {listed.map((short) => (
          <li key={short.id}>
            <button type="button" aria-haspopup="dialog" onClick={() => show(short.title)} aria-label={short.title + "，查看视频号观看方式"}>
              <span className="short-cover">
                <img src={asset("assets/nantang/" + short.id + ".jpg")} alt="" />
              </span>
              <span className="short-title">{short.title} <Arrow direction="out" /></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog className="channel-modal" ref={dialog} aria-labelledby="channel-title"
        onClose={() => setSelection(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button className="channel-close" type="button" aria-label="关闭视频号名片" onClick={() => dialog.current?.close()}>×</button>
          <h3 id="channel-title">{selection || "成都南堂馆"}</h3>
          <img src={code} alt="成都南堂馆官方微信视频号二维码" />
          <p>用微信扫码或长按识别，进入视频号主页{selection ? "查找这条短片" : "观看系列短片"}。</p>
          <div className="channel-tools">
            <a className="under" href={code} download="成都南堂馆视频号.jpg">保存二维码</a>
            <button type="button" className="under" onClick={copy}>复制视频号名称</button>
          </div>
          <span aria-live="polite">{copyStatus}</span>
        </div>
      </dialog>
    </section>
  );
}
