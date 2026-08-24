import { useEffect, useState } from "react";
import { BadgeCheck, CircleHelp, Eye, FileText, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { REVIEW_TUTORIAL_COMPLETE_VALUE, REVIEW_TUTORIAL_STORAGE_KEY, shouldShowReviewTutorial } from "@/lib/reviewTutorial";

const steps = [
  { icon: Eye, title: "先讀故事與資料", body: "每一張資料卡都包含夥伴說明、參考連結與附件。先了解內容和公開範圍，再決定下一步。" },
  { icon: MessageSquare, title: "留下溫暖、清楚的回覆", body: "若資料還不完整，可以在「給夥伴的備註」說明需要補充什麼，例如照片、語言版本或日期。" },
  { icon: BadgeCheck, title: "更新審核狀態", body: "選擇「審核中」、「待補資料」或「可公開」，再按儲存備註。這能讓每位管理員知道目前進度。" },
  { icon: FileText, title: "核准後才轉入公開網站", body: "只有狀態為「可公開」的資料才會出現轉換按鈕。請選擇轉為活動、影音或公告；送出後網站就會讀取新內容。" },
];

export default function ReviewTutorial() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const previewRequested = new URLSearchParams(window.location.search).get("tutorial") === "1";
    setOpen(previewRequested || shouldShowReviewTutorial(localStorage.getItem(REVIEW_TUTORIAL_STORAGE_KEY)));
  }, []);

  const closeAndRemember = () => {
    localStorage.setItem(REVIEW_TUTORIAL_STORAGE_KEY, REVIEW_TUTORIAL_COMPLETE_VALUE);
    setOpen(false);
  };

  return <>
    <Button variant="outline" className="rounded-full border-gold/40 text-gold-deep" onClick={() => setOpen(true)}>
      <CircleHelp size={16} /> 使用教學
    </Button>
    <Dialog open={open} onOpenChange={(nextOpen) => nextOpen ? setOpen(true) : closeAndRemember()}>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto border-gold/30 bg-background p-0 text-foreground sm:rounded-[2rem]">
        <div className="border-b border-gold/20 bg-gold-wash px-6 py-7 md:px-9">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sapphire text-pearl"><Sparkles size={20} /></div>
          <DialogHeader className="mt-5 text-left">
            <DialogTitle className="font-serif-tc text-3xl text-ink">歡迎使用夥伴資料審核</DialogTitle>
            <DialogDescription className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">這個後台的目的不是快速把資料上線，而是先好好理解夥伴的故事，再用清楚、合宜的方式分享出去。以下四步可協助你完成一次審核。</DialogDescription>
          </DialogHeader>
        </div>
        <ol className="grid gap-4 px-6 py-7 md:grid-cols-2 md:px-9">
          {steps.map(({ icon: Icon, title, body }, index) => <li key={title} className="rounded-2xl border border-gold/20 bg-card p-5">
            <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-gold-wash text-sm font-semibold text-gold-deep">{index + 1}</span><Icon size={19} className="text-gold-deep" /></div>
            <h3 className="mt-4 font-serif-tc text-xl font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{body}</p>
          </li>)}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 px-6 py-5 md:px-9">
          <p className="text-xs leading-5 text-muted-foreground">之後若需要複習，可隨時按頁面右上角的「使用教學」。</p>
          <Button className="rounded-full bg-sapphire text-pearl" onClick={closeAndRemember}>我明白了，開始審核</Button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
