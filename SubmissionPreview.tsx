import { Eye, ExternalLink, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FormattedText } from "@/components/RichTextArea";

type PreviewData = { title: string; summary: string; story: string; referenceUrl: string; category: string; targetArea: string };
const targetNames: Record<string, string> = { home: "首頁", about: "關於我們", whatWeDo: "我們做什麼", resources: "資源與影音", news: "最新消息", events: "活動", contact: "聯絡我們", unsure: "待團隊判斷" };
const categoryNames: Record<string, string> = { event: "活動", music: "音樂", video: "影片", story: "故事", photo: "圖像", update: "內容更新", other: "其他" };

export default function SubmissionPreview({ data }: { data: PreviewData }) {
  const [open, setOpen] = useState(false);
  const title = data.title.trim() || "你的內容標題";
  const body = data.summary.trim() || data.story.trim() || "這裡會呈現夥伴提供的摘要或故事；送出後仍需經團隊審核，才會出現在正式網站。";
  return <><Button type="button" variant="outline" onClick={() => setOpen(true)} className="rounded-full border-gold/40 text-gold-deep"><Eye size={17} />先看預覽</Button><Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-h-[88vh] max-w-xl overflow-y-auto border-gold/30 bg-background p-0 text-foreground sm:rounded-[2rem]"><div className="border-b border-gold/20 bg-gold-wash px-7 py-6"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sapphire text-pearl"><Sparkles size={18} /></div><DialogHeader className="mt-4 text-left"><DialogTitle className="font-serif-tc text-3xl text-ink">更新內容預覽</DialogTitle><DialogDescription className="mt-2 text-sm leading-6 text-ink-soft">這是依照你選擇的內容類型與目標頁面製作的概念預覽；它不會自動發布，也不代表最終版面。</DialogDescription></DialogHeader></div><div className="p-7"><p className="eyebrow">{targetNames[data.targetArea] || "網站內容"} · {categoryNames[data.category] || "內容"}</p><article className="mt-4 overflow-hidden rounded-[1.75rem] border border-gold/30 bg-card shadow-[0_18px_45px_-34px_rgba(19,21,65,.6)]"><div className="h-2 bg-gradient-to-r from-sapphire via-gold to-sapphire" /><div className="p-7"><p className="font-display text-lg italic text-gold-deep">Face to Love</p><h3 className="mt-3 font-serif-tc text-3xl font-semibold leading-tight text-ink">{title}</h3><p className="mt-4 whitespace-pre-line leading-7 text-ink-soft"><FormattedText value={body} /></p>{data.referenceUrl ? <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-deep">查看相關連結 <ExternalLink size={15} /></span> : <span className="mt-6 inline-block rounded-full border border-gold/35 px-4 py-2 text-sm text-gold-deep">了解更多</span>}</div></article><p className="mt-5 text-xs leading-5 text-muted-foreground">正式發布前，管理員可補上圖片、調整三語文字、確認連結與決定實際顯示位置。</p></div></DialogContent></Dialog></>;
}
