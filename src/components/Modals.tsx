import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GraduationCap,
  Layers,
  Mail,
  Maximize2,
  PhoneCall,
  Printer,
  Search,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { CaseStudy, Lang } from "@/data/portfolioData";

interface CaseModalProps {
  study: CaseStudy | null;
  lang: Lang;
  onClose: () => void;
}

export function CaseStudyModal({ study, lang, onClose }: CaseModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#08090C]/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="caseModalTitle"
        >
          <motion.div
            className="glass-obsidian relative w-full max-w-2xl overflow-hidden rounded-t-[28px] text-[#F4F5F6] sm:rounded-[20px]"
            initial={{ opacity: 0, y: 28, scale: 0.985, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 14, scale: 0.99, filter: "blur(4px)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-h-[88dvh] overflow-y-auto overscroll-contain p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-h-[90vh] sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#A8ADB6]/16 pb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-[20px] border border-[#A8ADB6]/25 bg-[#333943]/42 px-3 py-1 font-mono text-[11px] font-medium text-[#E6E7E9]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.8} />
                    <span>
                      {study.tag[lang]} · {study.location}
                    </span>
                  </div>
                  <h3
                    id="caseModalTitle"
                    className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#F4F5F6] sm:text-3xl"
                  >
                    {study.title[lang]}
                  </h3>
                  <p className="mt-1 text-sm text-[#B9BEC6]">{study.subtitle[lang]}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === "id" ? "Tutup laporan" : "Close report"}
                  className="pressable glass-pill-dark flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              <div className="mt-6 overflow-hidden rounded-[8px] border border-[#A8ADB6]/22 bg-[#0B0D11]">
                <img
                  src={study.image}
                  alt={study.title[lang]}
                  style={{ objectPosition: study.imagePosition ?? "50% 50%" }}
                  className="h-56 w-full object-cover"
                />
              </div>

              <div className="glass-inner mt-5 grid grid-cols-3 divide-x divide-[#A8ADB6]/16 rounded-[8px] p-3.5">
                {study.metrics.map((m) => (
                  <div key={m.value} className="px-3 first:pl-1 last:pr-1">
                    <div className="text-[11px] text-[#A8ADB6]">{m.label[lang]}</div>
                    <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-[#F4F5F6] sm:text-sm">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D8DBDF]">{study.overview[lang]}</p>

              <div className="mt-6 grid gap-5 border-t border-[#A8ADB6]/16 pt-5 sm:grid-cols-2">
                <div className="glass-inner rounded-[8px] p-4">
                  <div className="mb-2.5 font-mono text-xs font-semibold text-[#A8ADB6] uppercase">
                    {lang === "id" ? "Potensi Bahaya" : "Identified Hazards"}
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#D8DBDF]">
                    {study.hazards[lang].map((h, i) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="font-mono text-[11px] font-medium text-[#8E939C]">0{i + 1}</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-inner rounded-[8px] p-4">
                  <div className="mb-2.5 font-mono text-xs font-semibold text-[#E6E7E9] uppercase">
                    {lang === "id" ? "Pengendalian K3" : "Safety Controls"}
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-[#F4F5F6]">
                    {study.controls[lang].map((c, i) => (
                      <li key={c} className="flex gap-2.5">
                        <span className="font-mono text-[11px] font-semibold text-[#A8ADB6]">0{i + 1}</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="glass-inner mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[8px] p-5">
                <div className="max-w-md">
                  <div className="font-mono text-[11px] font-semibold text-[#A8ADB6] uppercase">
                    {lang === "id" ? "Hasil Kepatuhan K3" : "Verified Safety Outcome"}
                  </div>
                  <div className="mt-1 text-sm font-medium leading-relaxed text-[#F4F5F6]">
                    {study.outcome[lang]}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="pressable btn-bordeaux-pearl rounded-[20px] px-6 py-2.5 text-xs font-semibold"
                >
                  {lang === "id" ? "Tutup Laporan" : "Close Report"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ContactModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ContactModal({ open, lang, onClose, onToast }: ContactModalProps) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("HSE / K3 Officer");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const email = "ahmadrizkisyahputra1209@gmail.com";

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = email;
        tmp.setAttribute("readonly", "");
        tmp.style.position = "fixed";
        tmp.style.opacity = "0";
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      setCopied(true);
      onToast(lang === "id" ? `Email disalin: ${email}` : `Copied: ${email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast(email);
    }
  };

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      onToast(lang === "id" ? "Mohon isi nama dan pesan terlebih dahulu." : "Please enter your name and message.");
      return;
    }
    const text = encodeURIComponent(
      `Halo Ahmad Rizki Syah Putra,\n\nSaya ${name.trim()}.\nTopik K3/HSE: ${topic}\n\n${message.trim()}`
    );
    window.open(`https://wa.me/6289523651632?text=${text}`, "_blank", "noopener,noreferrer");
    onToast(lang === "id" ? "Membuka WhatsApp..." : "Opening WhatsApp...");
  };

  const sendEmail = () => {
    if (!name.trim() || !message.trim()) {
      onToast(lang === "id" ? "Mohon isi nama dan pesan terlebih dahulu." : "Please enter your name and message.");
      return;
    }
    const subj = encodeURIComponent(`[Portofolio K3 / HSE] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(
      `Halo Ahmad Rizki,\n\nNama/Perusahaan: ${name.trim()}\nTopik: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${email}?subject=${subj}&body=${body}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#08090C]/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contactModalTitle"
        >
          <motion.div
            className="glass-obsidian relative max-h-[88dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-[28px] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#F4F5F6] sm:max-h-[92vh] sm:rounded-[20px] sm:p-8"
            initial={{ opacity: 0, y: 28, scale: 0.985, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 14, scale: 0.99, filter: "blur(4px)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#A8ADB6]/16 pb-4">
              <div>
                <h3 id="contactModalTitle" className="text-2xl font-bold tracking-[-0.025em] text-[#F4F5F6]">
                  {lang === "id" ? "Hubungi Ahmad Rizki" : "Contact Ahmad Rizki"}
                </h3>
                <p className="mt-1 text-sm text-[#B9BEC6]">
                  {lang === "id"
                    ? "Tuban & Surabaya, Jawa Timur · Siap penempatan tim K3 / HSE"
                    : "Tuban & Surabaya, East Java · Ready for HSE / Safety placement"}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="pressable glass-pill-dark flex h-10 w-10 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={copyEmail}
                className="pressable glass-inner flex items-center justify-between rounded-xl px-4 py-3 text-left hover:border-[#A8ADB6]/40"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#A8ADB6]">
                    <Mail className="h-3 w-3 text-[#E6E7E9]" strokeWidth={1.8} />
                    <span>Email</span>
                  </div>
                  <div className="mt-0.5 truncate text-xs font-medium text-[#F4F5F6]">{email}</div>
                </div>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-[#E6E7E9]" strokeWidth={2} />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-[#A8ADB6]" strokeWidth={1.65} />
                )}
              </button>

              <a
                href="https://wa.me/6289523651632"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable glass-inner flex items-center justify-between rounded-xl px-4 py-3 hover:border-[#A8ADB6]/40"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#A8ADB6]">
                    <PhoneCall className="h-3 w-3 text-[#E6E7E9]" strokeWidth={1.8} />
                    <span>WhatsApp</span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#F4F5F6]">+62 895-2365-1632</div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#E6E7E9]">Chat</span>
              </a>
            </div>

            <form onSubmit={sendWhatsApp} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-[#E6E7E9]">
                    {lang === "id" ? "Nama / Perusahaan" : "Name / Company"}
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === "id" ? "cth. PT Konstruksi Aman" : "e.g. PT Konstruksi Aman"}
                    className="w-full rounded-xl border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-3.5 py-2.5 text-base text-[#F4F5F6] placeholder-[#8E939C] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="c-topic" className="mb-1.5 block text-xs font-semibold text-[#E6E7E9]">
                    {lang === "id" ? "Posisi / Kebutuhan" : "Role / Inquiry"}
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#A8ADB6]/22 bg-[#0B0D11] px-3.5 py-2.5 text-base text-[#F4F5F6] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
                  >
                    <option value="HSE / K3 Officer">HSE / K3 Officer</option>
                    <option value="Safety Supervisor">Safety Supervisor</option>
                    <option value="SMK3 & Compliance Specialist">SMK3 &amp; Compliance Specialist</option>
                    <option value="Digital HSE & Systems">Digital HSE &amp; Systems</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold text-[#E6E7E9]">
                  {lang === "id" ? "Pesan" : "Message"}
                </label>
                <textarea
                  id="c-msg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={lang === "id" ? "Tulis detail posisi K3 atau jadwal wawancara..." : "Share HSE role or interview details..."}
                  className="w-full resize-none rounded-xl border border-[#A8ADB6]/22 bg-[#0B0D11]/75 px-3.5 py-2.5 text-base text-[#F4F5F6] placeholder-[#8E939C] focus:border-[#E6E7E9] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="pressable btn-bordeaux-pearl inline-flex min-h-[46px] flex-1 items-center justify-center rounded-[20px] px-6 py-3 text-sm font-semibold"
                >
                  {lang === "id" ? "Kirim via WhatsApp" : "Send via WhatsApp"}
                </button>
                <button
                  type="button"
                  onClick={sendEmail}
                  className="pressable glass-pill-dark inline-flex min-h-[46px] items-center justify-center rounded-[20px] px-5 py-3 text-sm font-medium"
                >
                  Email
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ResumeBriefModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onOpenContact: () => void;
}

export function ResumeBriefModal({
  open,
  lang,
  onClose,
  onOpenContact,
}: ResumeBriefModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#08090C]/80 p-0 backdrop-blur-md sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resumeModalTitle"
        >
          <motion.div
            className="glass-obsidian print-white-sheet relative w-full max-w-2xl overflow-hidden rounded-t-[28px] text-[#F4F5F6] sm:rounded-[20px]"
            initial={{ opacity: 0, y: 28, scale: 0.985, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 14, scale: 0.99, filter: "blur(4px)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-h-[88dvh] overflow-y-auto overscroll-contain p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-h-[90vh] sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#A8ADB6]/16 pb-5">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/ahmad-hse-front.webp?v=studio3"
                    alt="Ahmad Rizki Syah Putra, S.T."
width={320}
                    height={400}
                    className="h-14 w-14 rounded-[8px] border border-[#A8ADB6]/35 object-cover object-[50%_15%]"
                  />
                  <div>
                    <h3 id="resumeModalTitle" className="text-xl font-bold tracking-tight text-[#F4F5F6] sm:text-2xl">
                      Ahmad Rizki Syah Putra, S.T.
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#D8DBDF]">
                      Ahli K3 Umum (AK3U) Kemenaker RI · HSE Officer &amp; Safety Systems
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A8ADB6]">
                      Tuban &amp; Surabaya · +62 895-2365-1632 · ahmadrizkisyahputra1209@gmail.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="pressable glass-pill-dark flex h-10 w-10 shrink-0 items-center justify-center rounded-full print:hidden"
                >
                  <X className="h-4 w-4" strokeWidth={1.85} />
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="glass-inner rounded-[8px] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#E6E7E9]">
                    <Award className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2} />
                    <span>{lang === "id" ? "Sertifikasi & Regulasi" : "Certification"}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#F4F5F6]">
                    Ahli K3 Umum (AK3U) Kemenaker RI
                  </div>
                  <div className="mt-0.5 text-xs text-[#B9BEC6]">
                    Lulusan PJK3 Mutiara Mutu Sertifikasi · UU No. 1/1970, SMK3 PP No. 50/2012, P2K3, K3 Konstruksi, Listrik, Kebakaran &amp; Lingkungan Kerja.
                  </div>
                </div>

                <div className="glass-inner rounded-[8px] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#E6E7E9]">
                    <GraduationCap className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2} />
                    <span>{lang === "id" ? "Pendidikan & Digital HSE" : "Education & Tooling"}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-[#F4F5F6]">
                    S1 Teknik Sipil (Lulusan Okt 2026)
                  </div>
                  <div className="mt-0.5 text-xs text-[#B9BEC6]">
                    Memadukan ketajaman metode rekayasa dengan pengembangan aplikasi web <strong>Tools K3 (18 Modul)</strong> + skrip Python/AI audit SMK3.
                  </div>
                </div>
              </div>

              <div className="glass-inner mt-5 rounded-[8px] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E6E7E9]">
                  <Layers className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2} />
                  <span>
                    {lang === "id"
                      ? "Kompetensi Inti Lintas Sektor (Konstruksi, Manufaktur, Energi & Logistik)"
                      : "Cross-Industry HSE Capabilities"}
                  </span>
                </div>
                <div className="mt-3 grid gap-2 text-xs text-[#D8DBDF] sm:grid-cols-2">
                  <div>• IBPR / HIRADC 5×5 &amp; Job Safety Analysis (JSA)</div>
                  <div>• Permit to Work (PTW) &amp; Zona Eksklusi Alat Berat</div>
                  <div>• Inspeksi Shift 17 Titik, LOTO, APAR (PER.04/MEN/1980)</div>
                  <div>• Statistik Kecelakaan PER.03/MEN/1998 (FR, SR, ALTR)</div>
                  <div>• Toolbox Meeting (TBM) &amp; Tindak Lanjut Kanban CAPA</div>
                  <div>• Otomasi RKS/SOP K3 via Python &amp; Laporan P2K3</div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A8ADB6]/16 pt-5 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="pressable glass-pill-dark inline-flex min-h-[42px] items-center gap-2 rounded-[20px] px-4 text-xs font-semibold"
                >
                  <Printer className="h-3.5 w-3.5 text-[#A8ADB6]" strokeWidth={1.85} />
                  <span>{lang === "id" ? "Cetak Ringkasan" : "Print Brief"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="pressable btn-bordeaux-pearl inline-flex min-h-[42px] items-center gap-2 rounded-[20px] px-5 text-xs font-semibold"
                >
                  <span>{lang === "id" ? "Undang Wawancara / Hubungi" : "Invite for Interview"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface CommandPaletteModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
  onCopyEmail: () => void;
}

export function CommandPaletteModal({
  open,
  lang,
  onClose,
  onNavigate,
  onOpenResume,
  onOpenContact,
  onCopyEmail,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const actions = [
    { id: "sec-kred", label: lang === "id" ? "Sertifikasi AK3U & Kredensial" : "AK3U & Credentials", keywords: "ak3u mutiara mutu sertifikasi kemenaker ri s1 teknik sipil", tag: "#kredensial", run: () => onNavigate("kredensial") },
    { id: "sec-tools", label: lang === "id" ? "Tools K3 (18 Modul) (18 Modul)" : "4K Gallery & Tools K3 Suite", keywords: "ibpr 5x5 matriks risiko per.03/men/1998 fr sr altr capa ptw apar regulasi shift 17 titik", tag: "#tools-k3", run: () => onNavigate("tools-k3") },
    { id: "sec-sektor", label: lang === "id" ? "Sektor Industri" : "Cross-Sector HRD Readiness", keywords: "konstruksi manufaktur energi migas b3 logistik pergudangan", tag: "#sektor", run: () => onNavigate("sektor") },
    { id: "sec-cases", label: lang === "id" ? "Studi Kasus & Proyek HSE" : "HSE Case Studies", keywords: "hiradc ptw rigging crane audit ai python smkk", tag: "#karya", run: () => onNavigate("karya") },
    { id: "sec-timeline", label: lang === "id" ? "Alur Risiko & 5 Hierarki Pengendalian K3" : "5-Tier Hierarchy & Risk Workflow", keywords: "eliminasi substitusi rekayasa teknik administratif apd hiradc pp 50/2012 smk3 python p2h", tag: "#sistem", run: () => onNavigate("sistem") },
    { id: "act-resume", label: lang === "id" ? "Buka Ringkasan CV" : "Open Printable HRD Brief", keywords: "cv resume ringkasan cetak pdf hrd", tag: "Print", run: onOpenResume },
    { id: "act-copy", label: lang === "id" ? "Salin Email Ahmad Rizki" : "Copy Email Address", keywords: "email salin copy kontak", tag: "Clipboard", run: onCopyEmail },
    { id: "act-contact", label: lang === "id" ? "Hubungi Saya / WhatsApp" : "Schedule Interview / Contact", keywords: "wawancara interview whatsapp telepon hire", tag: "Kontak", run: onOpenContact },
  ];

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.tag.toLowerCase().includes(query.toLowerCase()) ||
      a.keywords.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#08090C]/80 p-4 pt-20 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation search"
        >
          <motion.div
            className="glass-obsidian w-full max-w-lg overflow-hidden rounded-[20px]"
            initial={{ opacity: 0, scale: 0.97, y: -10, filter: "blur(5px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, y: -6, filter: "blur(4px)" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-[#A8ADB6]/16 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#A8ADB6]" strokeWidth={2} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "id" ? "Cari modul Tools K3, sertifikasi, atau kontak..." : "Search Tools K3, credentials, or contact..."}
                className="w-full bg-transparent text-base text-[#F4F5F6] placeholder-[#8E939C] focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[#A8ADB6]/25 bg-[#333943]/45 px-2 py-0.5 font-mono text-[10px] text-[#E6E7E9]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-[#B9BEC6]">
                  {lang === "id" ? "Tidak ada bagian yang cocok." : "No matching quick action."}
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                    className="pressable group flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 text-left text-xs font-medium text-[#D8DBDF] hover:bg-[#333943]/40 hover:text-[#F4F5F6]"
                  >
                    <span className="flex items-center gap-2.5">
                      <ArrowRight className="h-3.5 w-3.5 text-[#A8ADB6] group-hover:text-[#E6E7E9]" strokeWidth={2} />
                      <span>{item.label}</span>
                    </span>
                    <span className="rounded-[20px] border border-[#A8ADB6]/20 bg-[#0B0D11]/65 px-2 py-0.5 font-mono text-[10px] text-[#A8ADB6]">
                      {item.tag}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export interface LightboxSlide {
  id: string;
  /** Label kategori di header pemirsa; default "4K UHD" untuk tangkapan Tools K3. */
  badge?: string;
  title: string;
  subtitle: string;
  imageDesktop: string;
  imageMobile?: string;
}

interface ImageLightbox4KModalProps {
  open: boolean;
  slides: LightboxSlide[];
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  onClose: () => void;
  lang: Lang;
}

export function ImageLightbox4KModal({
  open,
  slides,
  activeIdx,
  onChangeIdx,
  onClose,
  lang,
}: ImageLightbox4KModalProps) {
  const [zoomScale, setZoomScale] = useState<1 | 1.5 | 2.1>(1);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (!open) {
      setZoomScale(1);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIdx((activeIdx + 1) % slides.length);
      if (e.key === "ArrowLeft") onChangeIdx((activeIdx - 1 + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, activeIdx, slides.length, onChangeIdx, onClose]);

  const current = slides[activeIdx] ?? slides[0];
  const imgSrc =
    device === "mobile" && current?.imageMobile ? current.imageMobile : current?.imageDesktop;

  const modalNode = (
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-[#08090C]/96 p-2 backdrop-blur-xl sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-2 pb-3 text-[#F4F5F6]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-[20px] bg-[#E6E7E9] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#171A21]">
                  {current.badge ?? "4K UHD"}
                </span>
                <span className="truncate text-sm font-semibold sm:text-base">{current.title}</span>
              </div>
              <p className="mt-0.5 truncate text-xs text-[#B9BEC6]">{current.subtitle}</p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {current.imageMobile && (
                <div className="inline-flex rounded-full border border-[#A8ADB6]/22 bg-[#0B0D11]/80 p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDevice("desktop");
                      setZoomScale(1);
                    }}
                    className={`rounded-[20px] px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                      device === "desktop" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                    }`}
                  >
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDevice("mobile");
                      setZoomScale(1);
                    }}
                    className={`rounded-[20px] px-2.5 py-1 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                      device === "mobile" ? "bg-[#E6E7E9] text-[#171A21]" : "text-[#B9BEC6] hover:text-[#E6E7E9]"
                    }`}
                  >
                    Mobile
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  setZoomScale((z) => (z === 1 ? 1.5 : z === 1.5 ? 2.1 : 1))
                }
                aria-label={lang === "id" ? "Ubah pembesaran" : "Toggle zoom"}
                className="pressable glass-pill-dark inline-flex h-10 items-center gap-1.5 rounded-[20px] px-3.5 font-mono text-xs font-semibold"
              >
                {zoomScale > 1 ? (
                  <ZoomOut className="h-3.5 w-3.5" />
                ) : (
                  <ZoomIn className="h-3.5 w-3.5" />
                )}
                <span>{Math.round(zoomScale * 100)}%</span>
              </button>

              <button
                type="button"
                onClick={onClose}
aria-label={lang === "id" ? "Tutup pratinjau 4K" : "Close 4K viewer"}
                className="pressable btn-bordeaux-pearl flex h-10 w-10 items-center justify-center rounded-full"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 w-full flex-1 items-center justify-center">
            <div className="relative mx-auto max-h-full w-full max-w-[1380px] overflow-auto overscroll-contain rounded-[20px] border border-[#A8ADB6]/22 bg-[#0B0D11] p-2 shadow-2xl sm:p-4">
              <img
                src={imgSrc}
                alt={current.title}
                onClick={() => setZoomScale((z) => (z === 1 ? 1.5 : 1))}
                style={{
                  width: zoomScale === 1 ? "100%" : `${zoomScale * 100}%`,
                  maxWidth: zoomScale === 1 && device === "desktop" ? "100%" : device === "mobile" && zoomScale === 1 ? "390px" : "none",
                }}
                className={`mx-auto block h-auto cursor-zoom-in rounded-xl object-contain transition-[width] duration-200 ${
                  device === "mobile" ? "shadow-beautiful-lg" : ""
                }`}
              />
            </div>
          </div>

          <div className="mx-auto mt-3 flex w-full max-w-[1380px] items-center justify-between gap-2 pb-[env(safe-area-inset-bottom,0px)]">
            <button
              type="button"
              onClick={() => onChangeIdx((activeIdx - 1 + slides.length) % slides.length)}
              className="pressable glass-pill-dark flex h-10 shrink-0 items-center gap-1 rounded-[20px] px-3.5 text-xs font-semibold"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{lang === "id" ? "Sebelumnya" : "Previous"}</span>
            </button>

            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-1">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onChangeIdx(idx)}
                  className={`shrink-0 rounded-[20px] px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    idx === activeIdx
                      ? "bg-[#E6E7E9] text-[#171A21]"
                      : "glass-pill-dark"
                  }`}
                >
                  0{idx + 1} · {s.title.split(" — ")[0].slice(0, 18)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onChangeIdx((activeIdx + 1) % slides.length)}
              className="pressable glass-pill-dark flex h-10 shrink-0 items-center gap-1 rounded-[20px] px-3.5 text-xs font-semibold"
            >
              <span className="hidden sm:inline">{lang === "id" ? "Berikutnya" : "Next"}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return modalNode;
  return createPortal(modalNode, document.body);
}

export { Maximize2 };
