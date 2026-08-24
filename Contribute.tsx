import { ChangeEvent, FormEvent, useState } from "react";
import { CheckCircle2, ChevronRight, FileText, HeartHandshake, ImageUp, Lightbulb, Loader2, LockKeyhole, Send, UploadCloud, type LucideIcon } from "lucide-react";
import { Link } from "wouter";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { Language, useI18n } from "@/lib/i18n";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import SubmissionPreview from "@/components/SubmissionPreview";
import RichTextArea from "@/components/RichTextArea";

const OFFICIAL_LOGO_URL = "/manus-storage/face-to-love-official-logo_b5a58882.jpg";
type ContentCategory = "event" | "music" | "video" | "story" | "photo" | "update" | "other";
type DesiredAction = "add" | "replace" | "revise" | "idea";
type TargetArea = "home" | "about" | "whatWeDo" | "resources" | "news" | "events" | "contact" | "unsure";
type SubmissionForm = { category: ContentCategory; desiredAction: DesiredAction; targetArea: TargetArea; sourceLanguage: Language; title: string; summary: string; story: string; referenceUrl: string; contactEmail: string; consent: boolean };

const words = {
  zh: { eyebrow: "CO-CREATE WITH US", title: "把你的故事，交給愛來延續", intro: "不需要懂網頁設計。用你熟悉的文字、照片、連結或檔案，把想更新的內容交給我們；團隊會先審核，再把合適的內容帶進網站。", login: "登入後開始提交", steps: ["告訴我們想更新什麼", "附上你已有的素材", "等待團隊回應"], titleLabel: "這份資料的標題", titleHint: "例如：10 月敬拜之夜、最新單曲、想分享的見證", type: "內容類型", action: "希望我們怎麼處理？", area: "你覺得它最適合放在哪裡？", language: "原始資料語言", summary: "一句話摘要（選填）", story: "把想說的故事寫在這裡（選填）", link: "參考連結（選填）", email: "聯絡 Email（選填）", consent: "我確認上傳的內容可供 Face to Love 團隊審核，並理解未經同意不會直接公開。", create: "建立資料包並繼續", attachTitle: "現在，把素材放進這份資料包", attachIntro: "可一次選擇照片、PDF、純文字檔；每個檔案最多 6 MB。", select: "選擇檔案", complete: "完成提交", success: "你的資料包已安全送達", successBody: "團隊會先閱讀內容與附件，再決定如何回應、整理或放入網站。", home: "回到首頁", createAgain: "再建立一份資料包" },
  en: { eyebrow: "CO-CREATE WITH US", title: "Let your story continue in love", intro: "You do not need to know web design. Share the words, photos, links, or files you already have. Our team reviews every submission before anything is published.", login: "Sign in to start", steps: ["Tell us what you want to update", "Add the materials you have", "Hear back from the team"], titleLabel: "Title for this submission", titleHint: "For example: October worship night, new single, or a story to share", type: "Content type", action: "How would you like us to help?", area: "Where might it belong?", language: "Original language", summary: "One-sentence summary (optional)", story: "Share the story in your own words (optional)", link: "Reference link (optional)", email: "Contact email (optional)", consent: "I confirm that the Face to Love team may review these materials. Nothing will be published without approval.", create: "Create this content packet", attachTitle: "Now, add your materials", attachIntro: "Choose photos, PDFs, or text files. Each file may be up to 6 MB.", select: "Choose files", complete: "Finish submission", success: "Your content packet has arrived safely", successBody: "Our team will review the words and attachments before deciding how to respond, refine, or publish them.", home: "Back to home", createAgain: "Create another packet" },
  ja: { eyebrow: "CO-CREATE WITH US", title: "あなたの物語を、愛の中で続けよう", intro: "ウェブデザインの知識は必要ありません。すでにある文章、写真、リンク、ファイルを共有してください。公開前にチームが一件ずつ確認します。", login: "ログインして始める", steps: ["更新したいことを伝える", "手元にある素材を添える", "チームからの返信を待つ"], titleLabel: "この資料のタイトル", titleHint: "例：10月の礼拝の夜、新曲、分かち合いたい証し", type: "コンテンツの種類", action: "どのように進めますか？", area: "どこに掲載するのがよいですか？", language: "原文の言語", summary: "一文での要約（任意）", story: "あなたの言葉で物語を書いてください（任意）", link: "参照リンク（任意）", email: "連絡先メール（任意）", consent: "Face to Loveチームによる資料の確認に同意します。承認なしに公開されることはありません。", create: "資料パケットを作成", attachTitle: "次に、素材をこの資料パケットへ", attachIntro: "写真、PDF、テキストファイルを選べます。各ファイルは6MBまでです。", select: "ファイルを選ぶ", complete: "提出を完了", success: "資料パケットを安全に受け取りました", successBody: "チームが文章と添付を確認し、どのように応答・整理・公開するかを検討します。", home: "ホームへ戻る", createAgain: "もう一つ作成" },
} as const;

const categories: readonly [ContentCategory, string][] = [["event", "活動／聚會"], ["music", "音樂作品"], ["video", "影片／直播"], ["story", "見證／文章"], ["photo", "照片／圖像"], ["update", "既有內容修正"], ["other", "其他想法"]];
const actions: readonly [DesiredAction, string][] = [["add", "新增到網站"], ["replace", "替換舊內容"], ["revise", "修正或補充"], ["idea", "先討論這個想法"]];
const areas: readonly [TargetArea, string][] = [["home", "首頁"], ["about", "關於我們"], ["whatWeDo", "我們做什麼"], ["resources", "資源與影音"], ["news", "最新消息"], ["events", "活動"], ["contact", "聯絡我們"], ["unsure", "我不確定，請幫我判斷"]];

function initialForm(language: Language, email?: string | null): SubmissionForm {
  return { category: "event", desiredAction: "add", targetArea: "events", sourceLanguage: language, title: "", summary: "", story: "", referenceUrl: "", contactEmail: email || "", consent: false };
}

export default function Contribute() {
  const { lang } = useI18n();
  const text = words[lang];
  const { user, loading } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submissionId, setSubmissionId] = useState<number | null>(null);
  const [form, setForm] = useState<SubmissionForm>(() => initialForm(lang, user?.email));
  const utils = trpc.useUtils();
  const create = trpc.submissions.create.useMutation({ onSuccess: async (result) => { setSubmissionId(result.id); setStep(2); await utils.submissions.mine.invalidate(); }, onError: (error) => toast.error(error.message) });
  const upload = trpc.submissions.uploadAttachment.useMutation({ onError: (error) => toast.error(error.message) });
  const mine = trpc.submissions.mine.useQuery(undefined, { enabled: Boolean(user) });
  const currentSubmission = mine.data?.find((submission) => submission.id === submissionId);
  const steps: { number: 1 | 2 | 3; label: string; Icon: LucideIcon }[] = [{ number: 1, label: text.steps[0], Icon: Lightbulb }, { number: 2, label: text.steps[1], Icon: UploadCloud }, { number: 3, label: text.steps[2], Icon: HeartHandshake }];

  const submit = (event: FormEvent) => { event.preventDefault(); create.mutate({ ...form, consent: true }); };
  const uploadFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!submissionId) return;
    for (const file of files) {
      if (!( ["image/jpeg", "image/png", "image/webp", "application/pdf", "text/plain"] as string[]).includes(file.type)) { toast.error(`${file.name} 的格式尚未支援。`); continue; }
      if (file.size > 6 * 1024 * 1024) { toast.error(`${file.name} 超過 6 MB。`); continue; }
      const dataUrl = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = () => reject(new Error("無法讀取檔案")); reader.readAsDataURL(file); });
      await upload.mutateAsync({ submissionId, fileName: file.name, mimeType: file.type as "image/jpeg" | "image/png" | "image/webp" | "application/pdf" | "text/plain", dataUrl });
    }
    await utils.submissions.mine.invalidate();
    toast.success("素材已加入資料包。");
  };

  return <SiteLayout>
    <section className="page-hero"><div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]"><div><p className="eyebrow">{text.eyebrow}</p><h1 className="mt-5 font-serif-tc text-5xl font-semibold leading-tight text-ink">{text.title}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-ink-soft">{text.intro}</p></div><div className="mx-auto w-full max-w-sm rounded-[2rem] border border-gold/30 bg-white p-6 shadow-[0_25px_70px_-48px_rgba(20,18,58,.55)]"><img src={OFFICIAL_LOGO_URL} alt="Face to Love official logo" className="aspect-square w-full rounded-[1.4rem] object-contain" /></div></div></section>
    <section className="container pb-24">
      {loading ? <div className="grid min-h-60 place-items-center"><Loader2 className="animate-spin text-gold-deep" /></div> : null}
      {!loading && !user ? <section className="card-floating mx-auto max-w-2xl p-10 text-center"><LockKeyhole className="mx-auto text-gold-deep" size={34} /><h2 className="mt-5 font-serif-tc text-3xl font-semibold text-ink">{text.steps[0]}</h2><p className="mt-4 leading-7 text-ink-soft">{lang === "zh" ? "為了保護夥伴資料，請先登入；登入後就能安全建立資料包並追蹤提交狀態。" : lang === "en" ? "To protect partner materials, please sign in first. You will then be able to create a secure content packet and follow its status." : "パートナーの資料を守るため、まずログインしてください。安全な資料パケットを作成し、状態を確認できます。"}</p><Button onClick={() => startLogin()} className="mt-7 rounded-full bg-sapphire px-6 text-pearl">{text.login}<ChevronRight size={17} /></Button></section> : null}
      {user ? <><div className="mb-10 grid gap-3 sm:grid-cols-3">{steps.map(({ number, label, Icon }) => <div key={number} className={`rounded-2xl border p-4 ${step === number ? "border-gold/70 bg-gold-wash" : "border-gold/20 bg-card/60"}`}><div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full bg-sapphire text-sm text-pearl">{number}</span><span className="text-sm font-medium text-ink">{label}</span><Icon className="ml-auto text-gold-deep" size={18} /></div></div>)}</div>
      {step === 1 ? <form onSubmit={submit} className="card-floating mx-auto max-w-4xl p-6 md:p-9"><div className="grid gap-5 md:grid-cols-2"><Field label={text.titleLabel} value={form.title} onChange={(title) => setForm({ ...form, title })} required placeholder={text.titleHint} /><Select label={text.type} value={form.category} onChange={(category) => setForm({ ...form, category: category as ContentCategory })} options={categories} /><Select label={text.action} value={form.desiredAction} onChange={(desiredAction) => setForm({ ...form, desiredAction: desiredAction as DesiredAction })} options={actions} /><Select label={text.area} value={form.targetArea} onChange={(targetArea) => setForm({ ...form, targetArea: targetArea as TargetArea })} options={areas} /><Select label={text.language} value={form.sourceLanguage} onChange={(sourceLanguage) => setForm({ ...form, sourceLanguage: sourceLanguage as Language })} options={[["zh", "中文"], ["en", "English"], ["ja", "日本語"]]} /><Field label={text.email} value={form.contactEmail} type="email" onChange={(contactEmail) => setForm({ ...form, contactEmail })} /><div className="md:col-span-2"><RichTextArea label={text.summary} value={form.summary} onChange={(summary) => setForm({ ...form, summary })} rows={2} /></div><div className="md:col-span-2"><RichTextArea label={text.story} value={form.story} onChange={(story) => setForm({ ...form, story })} rows={7} /></div><div className="md:col-span-2"><Field label={text.link} value={form.referenceUrl} type="url" onChange={(referenceUrl) => setForm({ ...form, referenceUrl })} /></div><label className="md:col-span-2 flex gap-3 rounded-2xl border border-gold/25 bg-gold-wash p-4 text-sm leading-6 text-ink"><input type="checkbox" checked={form.consent} onChange={(event) => setForm({ ...form, consent: event.target.checked })} className="mt-1 h-4 w-4 accent-sapphire" /><span>{text.consent}</span></label></div><div className="mt-7 flex flex-wrap gap-3"><SubmissionPreview data={form} /><Button disabled={create.isPending || !form.consent} className="rounded-full bg-sapphire px-6 text-pearl">{create.isPending ? "…" : text.create}<ChevronRight size={17} /></Button></div></form> : null}
      {step === 2 && submissionId ? <section className="card-floating mx-auto max-w-3xl p-7 md:p-10"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-wash text-gold-deep"><UploadCloud size={23} /></div><h2 className="mt-5 font-serif-tc text-3xl font-semibold text-ink">{text.attachTitle}</h2><p className="mt-3 text-ink-soft">{text.attachIntro}</p><div className="mt-7 rounded-2xl border border-dashed border-gold/50 bg-gold-wash p-8 text-center"><Label htmlFor="partner-files" className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sapphire px-5 py-3 font-serif-tc text-pearl"><ImageUp size={18} />{upload.isPending ? "…" : text.select}</Label><Input id="partner-files" className="hidden" type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf,text/plain" onChange={uploadFiles} disabled={upload.isPending} /></div>{currentSubmission?.attachments.length ? <div className="mt-6 grid gap-3 sm:grid-cols-2">{currentSubmission.attachments.map((attachment) => <a key={attachment.id} href={attachment.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-gold/20 bg-card p-4 text-sm text-ink"><FileText className="text-gold-deep" size={19} /><span className="min-w-0 flex-1 truncate">{attachment.fileName}</span><CheckCircle2 className="text-gold-deep" size={17} /></a>)}</div> : null}<div className="mt-8 flex gap-3"><Button onClick={() => setStep(3)} className="rounded-full bg-sapphire px-6 text-pearl">{text.complete}<Send size={17} /></Button><Button type="button" variant="outline" className="rounded-full" onClick={() => setStep(1)}>←</Button></div></section> : null}
      {step === 3 ? <section className="card-floating mx-auto max-w-2xl p-10 text-center"><CheckCircle2 className="mx-auto text-gold-deep" size={42} /><h2 className="mt-5 font-serif-tc text-3xl font-semibold text-ink">{text.success}</h2><p className="mt-4 leading-7 text-ink-soft">{text.successBody}</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/"><Button className="rounded-full bg-sapphire text-pearl">{text.home}</Button></Link><button onClick={() => { setSubmissionId(null); setStep(1); setForm(initialForm(lang, user.email)); }} className="rounded-full border border-gold/35 px-5 py-2 text-sm text-gold-deep">{text.createAgain}</button></div></section> : null}
      </> : null}
    </section>
  </SiteLayout>;
}

function Field({ label, value, onChange, placeholder, type = "text", required = false }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string; required?: boolean }) { return <div><Label className="text-ink">{label}</Label><Input required={required} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} type={type} className="mt-2 bg-background text-ink placeholder:text-muted-foreground" /></div>; }
function TextArea({ label, value, onChange, rows = 4 }: { label: string; value: string; onChange: (value: string) => void; rows?: number }) { return <div><Label className="text-ink">{label}</Label><textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-xl border border-input bg-background p-3 text-sm leading-6 text-ink" /></div>; }
function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: readonly (readonly [string, string])[] }) { return <div><Label className="text-ink">{label}</Label><select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-ink">{options.map(([optionValue, optionLabel]) => <option key={optionValue} value={optionValue}>{optionLabel}</option>)}</select></div>; }
