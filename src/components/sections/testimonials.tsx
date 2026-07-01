"use client";

import React from "react";
import { Card } from "@/components/ui/card";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarColor: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Alex Rivera",
    role: "Chief Technology Officer",
    company: "Raycast",
    quote: "TAM IT đã thay đổi hoàn toàn hệ thống website của chúng tôi. Hiệu năng mượt mà hơn mong đợi, tỷ lệ chuyển đổi của khách hàng tăng vọt 42% chỉ sau vài ngày.",
    avatarColor: "from-violet-500 to-indigo-500",
  },
  {
    name: "Sophia Martinez",
    role: "Founder",
    company: "Vesper Labs",
    quote: "Sự hỗ trợ kỹ thuật và kiến trúc bảo mật enclaves do Nguyen Thanh Tam thiết kế thực sự rất ấn tượng. Code sạch sẽ, dễ mở rộng và hạ tầng vận hành rất ổn định.",
    avatarColor: "from-cyan-400 to-blue-500",
  },
  {
    name: "Marcus Vance",
    role: "Head of Interface Design",
    company: "Stripe",
    quote: "Nguyen Thanh Tam làm việc rất chuyên nghiệp. Khả năng giải quyết dứt điểm các sự cố máy chủ phức tạp cùng với tư duy thiết kế UX đỉnh cao.",
    avatarColor: "from-emerald-400 to-teal-500",
  },
  {
    name: "Elena Rostova",
    role: "VP of Product Engineering",
    company: "Supabase",
    quote: "Giao diện trang tổng quản trị vận hành do TAM IT phát triển trông cực kỳ cao cấp, mượt mà và trực quan. Đúng chuẩn chất lượng sản phẩm triệu đô.",
    avatarColor: "from-rose-400 to-pink-500",
  },
  {
    name: "Hiroshi Sato",
    role: "Principal Product Director",
    company: "Framer",
    quote: "Đường nét thiết kế glassmorphic mượt mà, kết hợp với các hiệu ứng chuyển động vi mô rất tinh tế. Hỗ trợ hệ thống cực kỳ nhanh chóng.",
    avatarColor: "from-amber-400 to-orange-500",
  },
  {
    name: "Liam O'Connor",
    role: "Lead Cloud Infrastructure Architect",
    company: "Zenith Systems",
    quote: "Cụm máy chủ do Tam cấu hình đã chịu được đợt traffic đột biến khủng khiếp mà không bị trễ một micro giây nào. Thật sự xuất sắc.",
    avatarColor: "from-indigo-500 to-purple-500",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28 overflow-hidden border-t border-card-border">
      {/* Background ambient lighting */}
      <div className="absolute top-[30%] left-[-15%] w-[500px] h-[300px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[500px] h-[300px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-600 dark:text-violet-300">
            PHẢN HỒI TỪ KHÁCH HÀNG
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground dark:text-white">
            Nhận Xét Từ Các{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Chuyên Gia
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base">
            Được tin dùng bởi các doanh nghiệp công nghệ hàng đầu trên hành trình số hóa và phát triển hệ thống.
          </p>
        </div>
      </div>

      {/* Infinite Marquees */}
      <div className="space-y-6 max-w-full overflow-hidden relative">
        {/* Dual-side gradient masking to fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Row 1: Leftward moving Marquee */}
        <div className="flex gap-6 w-max select-none">
          <div className="flex gap-6 animate-marquee-left">
            {testimonials.map((t, idx) => (
              <Card
                key={`left-1-${idx}`}
                className="w-[360px] p-6 border-card-border hover:border-violet-500/30 transition-all cursor-grab active:cursor-grabbing"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.avatarColor} flex items-center justify-center font-bold text-white text-xs border border-white/10 shadow-[0_0_8px_rgba(255,255,255,0.15)]`}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground dark:text-white">{t.name}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono tracking-wider uppercase block">
                      {t.role} // {t.company}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          {/* Seamless Duplicate */}
          <div className="flex gap-6 animate-marquee-left" aria-hidden="true">
            {testimonials.map((t, idx) => (
              <Card
                key={`left-2-${idx}`}
                className="w-[360px] p-6 border-card-border hover:border-violet-500/30 transition-all cursor-grab active:cursor-grabbing"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.avatarColor} flex items-center justify-center font-bold text-white text-xs border border-white/10 shadow-[0_0_8px_rgba(255,255,255,0.15)]`}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground dark:text-white">{t.name}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono tracking-wider uppercase block">
                      {t.role} // {t.company}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward moving Marquee */}
        <div className="flex gap-6 w-max select-none">
          <div className="flex gap-6 animate-marquee-right">
            {[...testimonials].reverse().map((t, idx) => (
              <Card
                key={`right-1-${idx}`}
                className="w-[360px] p-6 border-card-border hover:border-cyan-500/30 transition-all cursor-grab active:cursor-grabbing"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.avatarColor} flex items-center justify-center font-bold text-white text-xs border border-white/10 shadow-[0_0_8px_rgba(255,255,255,0.15)]`}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground dark:text-white">{t.name}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono tracking-wider uppercase block">
                      {t.role} // {t.company}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          {/* Seamless Duplicate */}
          <div className="flex gap-6 animate-marquee-right" aria-hidden="true">
            {[...testimonials].reverse().map((t, idx) => (
              <Card
                key={`right-2-${idx}`}
                className="w-[360px] p-6 border-card-border hover:border-cyan-500/30 transition-all cursor-grab active:cursor-grabbing"
              >
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.avatarColor} flex items-center justify-center font-bold text-white text-xs border border-white/10 shadow-[0_0_8px_rgba(255,255,255,0.15)]`}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground dark:text-white">{t.name}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono tracking-wider uppercase block">
                      {t.role} // {t.company}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
