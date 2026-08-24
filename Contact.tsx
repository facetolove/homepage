import { useEffect, useRef, useState, type FormEvent } from "react";
import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, PublicPageHero, SectionHeading } from "@/components/PublicPage";
import { contactInformation } from "@/lib/faceToLoveContent";
import { useManagedPage } from "@/hooks/useManagedPage";
import { useI18n } from "@/lib/i18n";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

const fallbackBooking = {
  formTitleZh: "預約", formTitleEn: "Booking", formDescriptionZh: "留下聯絡方式，我們會在合適的時間回覆您。", formDescriptionEn: "Leave your contact details and our team will reply when appropriate.",
  firstNameLabelZh: "姓氏", firstNameLabelEn: "Last name", lastNameLabelZh: "教會／所屬單位", lastNameLabelEn: "Church / Affiliation", emailLabelZh: "Email", emailLabelEn: "Email", phoneLabelZh: "電話（選填）", phoneLabelEn: "Phone (optional)", messageLabelZh: "合作內容與需求", messageLabelEn: "Collaboration details & needs", messagePlaceholderZh: "請告訴我們您想合作的內容與需求。", messagePlaceholderEn: "Please tell us about your collaboration details and needs.", privacyZh: "送出即表示您同意 Face to Love 僅為回覆本次聯絡而保存這些資料；您可隨時要求刪除。", privacyEn: "By sending, you agree that Face to Love may keep these details only to respond to this enquiry. You may request deletion at any time.", submitLabelZh: "送出預約資料", submitLabelEn: "Send booking request", successZh: "謝謝您的預約。我們已收到資料，會在合適的時間回覆您。", successEn: "Thank you. We received your booking request and will respond when appropriate.", contactTitleZh: "歡迎與我們說話。", contactTitleEn: "We would love to hear from you.", phone: contactInformation.phone, email: contactInformation.email, addressZh: contactInformation.address.zh, addressEn: contactInformation.address.en, instagram: contactInformation.instagram, facebook: contactInformation.facebook, isBookingEnabled: 1,
};

export default function Contact() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section } = useManagedPage("contact", lang);
  const bookingQuery = trpc.bookings.publicSettings.useQuery(undefined, { retry: false, staleTime: 30_000 });
  const booking = (bookingQuery.data || fallbackBooking) as unknown as typeof fallbackBooking;
  const intro = section("contact-intro", { title: lang === "zh" ? "與我們連結" : "Connect With Us", body: lang === "zh" ? "無論是合作、邀約、分享作品或支持使命，歡迎與我們連結。" : "For collaboration, invitations, sharing our work, or supporting this mission, we would love to connect." });
  const contactPanel = section("contact-panel", { title: lang === "zh" ? booking.contactTitleZh : booking.contactTitleEn || booking.contactTitleZh });
  return <PublicPageLayout>{!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <><PublicPageHero eyebrow="CONTACT · 聯絡我們" title={intro.title} lead={intro.body} /><section className="bw-page"><div className="container grid gap-px border border-border bg-border py-0 lg:grid-cols-[1.05fr_.95fr]"><ContactDetails title={contactPanel.title} booking={booking} lang={lang} /><BookingForm booking={booking} lang={lang} /></div></section></>}</PublicPageLayout>;
}

function ContactDetails({ title, booking, lang }: { title: string; booking: typeof fallbackBooking; lang: "zh" | "en" }) {
  return <div className="bg-background p-8 md:p-10"><SectionHeading eyebrow="FACE TO LOVE" title={title} /><div className="mt-10 divide-y divide-border border-y border-border"><a href={`tel:${booking.phone}`} className="flex items-center gap-4 py-5"><span className="text-lg">↗</span><span>{booking.phone}</span></a><div className="flex items-start gap-4 py-5"><span className="mt-1 text-lg">⌖</span><span className="leading-7">{lang === "en" ? booking.addressEn || booking.addressZh : booking.addressZh}</span></div><a href={`mailto:${booking.email}`} className="flex items-center gap-4 py-5"><span className="text-lg">✉</span><span>{booking.email}</span></a><a href="https://www.instagram.com/facetolove.taiwan" target="_blank" rel="noreferrer" className="flex items-center gap-4 py-5"><span className="text-lg">↗</span><span>Instagram · {booking.instagram}</span></a><a href="https://www.facebook.com/facetolove.tw" target="_blank" rel="noreferrer" className="flex items-center gap-4 py-5"><span className="text-lg">↗</span><span>Facebook · {booking.facebook}</span></a></div></div>;
}

function BookingForm({ booking, lang }: { booking: typeof fallbackBooking; lang: "zh" | "en" }) {
  const emptyForm = { firstName: "", lastName: "", email: "", phone: "", message: "", website: "" };
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sent) successRef.current?.focus(); }, [sent]);
  const submit = trpc.bookings.create.useMutation({
    onSuccess: () => { setSent(true); setForm(emptyForm); setErrors({}); setFormError(""); },
    onError: (error) => { const message = lang === "zh" ? "目前無法送出，請確認網路後再試一次。" : "We could not send this right now. Please check your connection and try again."; setFormError(message); toast.error(error.message); },
  });
  const text = (zh: keyof typeof booking, en: keyof typeof booking) => lang === "en" ? String(booking[en] || booking[zh] || "") : String(booking[zh] || "");
  const label = { firstName: text("firstNameLabelZh", "firstNameLabelEn"), lastName: text("lastNameLabelZh", "lastNameLabelEn"), email: text("emailLabelZh", "emailLabelEn") };
  const update = (field: keyof typeof form, value: string) => { setForm({ ...form, [field]: value }); if (errors[field]) setErrors({ ...errors, [field]: "" }); if (formError) setFormError(""); };
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.firstName.trim()) nextErrors.firstName = lang === "zh" ? `請填寫${label.firstName}。` : `Please enter your ${label.firstName.toLowerCase()}.`;
    if (!form.lastName.trim()) nextErrors.lastName = lang === "zh" ? `請填寫${label.lastName}。` : `Please enter your ${label.lastName.toLowerCase()}.`;
    if (!form.email.trim()) nextErrors.email = lang === "zh" ? "請填寫 Email。" : "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = lang === "zh" ? "請輸入有效的 Email 格式。" : "Please enter a valid email address.";
    if (Object.keys(nextErrors).length) { setErrors(nextErrors); setFormError(lang === "zh" ? "請先完成標示的必填欄位。" : "Please complete the highlighted required fields."); requestAnimationFrame(() => document.getElementById(`booking-${Object.keys(nextErrors)[0]}`)?.focus()); return; }
    submit.mutate({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined, message: form.message.trim() || undefined, language: lang });
  };
  const fieldClass = (key: "firstName" | "lastName" | "email") => `booking-field mt-2 h-12 w-full rounded-none border border-border bg-background px-3 text-base ${errors[key] ? "booking-field-error" : ""}`;
  if (booking.isBookingEnabled !== 1) return <div className="bg-muted p-8 md:p-10"><p className="bw-eyebrow">BOOKING</p><h2 className="mt-5 text-3xl font-semibold">{lang === "zh" ? "目前暫停收件" : "Booking is temporarily unavailable"}</h2><p className="mt-5 leading-8 text-foreground/70">{lang === "zh" ? "請以左側電話或 Email 與我們聯絡。" : "Please use the phone number or email on the left to contact us."}</p></div>;
  return <div className="bg-muted p-8 md:p-10"><p className="bw-eyebrow">BOOKING</p><h2 className="mt-5 text-3xl font-semibold">{text("formTitleZh", "formTitleEn")}</h2><p className="mt-4 max-w-xl leading-8 text-foreground/70">{text("formDescriptionZh", "formDescriptionEn")}</p>{sent ? <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className="booking-success sacred-reveal mt-8 p-6 text-sm leading-7"><p className="font-serif-tc text-2xl font-semibold">{lang === "zh" ? "我們已收到您的訊息。" : "Your message has been received."}</p><p className="mt-3">{text("successZh", "successEn")}</p><button type="button" onClick={() => setSent(false)} className="mt-5 border-b border-foreground pb-1 font-semibold">{lang === "zh" ? "再送一則訊息" : "Send another message"}</button></div> : <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2"><div className="sm:col-span-2" role="alert" aria-live="assertive">{formError ? <p className="booking-error border-l-2 border-foreground py-1 pl-3">{formError}</p> : null}</div><label className="block text-sm font-semibold">{label.firstName} *<input id="booking-firstName" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "booking-firstName-error" : undefined} value={form.firstName} onChange={(event) => update("firstName", event.target.value)} className={fieldClass("firstName")} />{errors.firstName ? <p id="booking-firstName-error" className="booking-error">{errors.firstName}</p> : null}</label><label className="block text-sm font-semibold">{label.lastName} *<input id="booking-lastName" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "booking-lastName-error" : undefined} value={form.lastName} onChange={(event) => update("lastName", event.target.value)} className={fieldClass("lastName")} />{errors.lastName ? <p id="booking-lastName-error" className="booking-error">{errors.lastName}</p> : null}</label><label className="block text-sm font-semibold sm:col-span-2">{label.email} *<input id="booking-email" type="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "booking-email-error" : undefined} value={form.email} onChange={(event) => update("email", event.target.value)} className={fieldClass("email")} />{errors.email ? <p id="booking-email-error" className="booking-error">{errors.email}</p> : null}</label><label className="block text-sm font-semibold sm:col-span-2">{text("phoneLabelZh", "phoneLabelEn")}<input id="booking-phone" type="tel" value={form.phone} onChange={(event) => update("phone", event.target.value)} className="booking-field mt-2 h-12 w-full rounded-none border border-border bg-background px-3 text-base" /></label><label className="block text-sm font-semibold sm:col-span-2">{text("messageLabelZh", "messageLabelEn")}<textarea id="booking-message" value={form.message} onChange={(event) => update("message", event.target.value)} placeholder={text("messagePlaceholderZh", "messagePlaceholderEn")} className="booking-field mt-2 min-h-36 w-full rounded-none border border-border bg-background p-3 text-base" /></label><div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} /></label></div><p className="text-xs leading-6 text-foreground/65 sm:col-span-2">{text("privacyZh", "privacyEn")}</p><div className="sm:col-span-2"><button disabled={submit.isPending} className="bw-action rounded-none px-6 py-3 text-base">{submit.isPending ? (lang === "zh" ? "送出中…" : "Sending…") : text("submitLabelZh", "submitLabelEn")}</button></div></form>}</div>;
}
