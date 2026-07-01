"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckSquare, Users, Award, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";

function Counter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const startTime = performance.now();
    const durationMs = duration * 1000;

    let animationFrameId: number;

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      
      // Easing: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentCount = Math.floor(easedProgress * (end - start) + start);
      
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

const stats = [
  { label: "Sự Cố Đã Khắc Phục", value: 520, suffix: "+", icon: CheckSquare, color: "text-rose-500 dark:text-rose-400" },
  { label: "Dự Án Đã Hoàn Thành", value: 154, suffix: "+", icon: Award, color: "text-violet-500 dark:text-violet-400" },
  { label: "Khách Hàng Tin Tưởng", value: 120, suffix: "+", icon: Users, color: "text-cyan-500 dark:text-cyan-400" },
  { label: "Cam Kết Hài Lòng", value: 100, suffix: "%", icon: ShieldAlert, color: "text-emerald-500 dark:text-emerald-400" },
];

const timeline = [
  { year: "2020", title: "Khởi Đầu Hệ Thống", desc: "Nghiên cứu sâu về quản trị hệ thống Linux, ảo hóa, thiết lập hạ tầng mạng local LAN/WAN và tường lửa." },
  { year: "2022", title: "Lập Trình Chuyên Sâu", desc: "Mở rộng sang mảng Lập trình Fullstack. Nghiên cứu sâu về các framework hiện đại như React, Next.js, Node.js." },
  { year: "2024", title: "Kiến Trúc IT & Cloud", desc: "Đảm nhận thiết kế hệ thống chịu tải lớn, tối ưu hóa database, và vận hành tự động hóa cloud serverless." },
  { year: "2026", title: "Dịch Vụ IT Toàn Diện", desc: "Thành lập thương hiệu TAM IT SERVICES. Hỗ trợ trọn gói tất cả các vấn đề kỹ thuật và phát triển dự án." },
];

export function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden border-t border-card-border bg-slate-500/5 dark:bg-black/[0.15]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-600 dark:text-violet-300">
              VỀ CHÚNG TÔI
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground dark:text-white leading-tight">
              Nguyen Thanh Tam & Dịch Vụ{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
                IT Chuyên Nghiệp
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              Xin chào, tôi là <strong>Nguyen Thanh Tam</strong>. Là một kỹ sư hệ thống kiêm lập trình viên Fullstack, mục tiêu của tôi là cung cấp giải pháp hỗ trợ kỹ thuật trọn gói, giải quyết triệt để mọi lỗi hệ thống và tối ưu dự án phần mềm của bạn.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
              Chúng tôi nói không với các cấu hình boilerplate chung chung và các giải pháp tạm thời. Mọi dự án và hệ thống qua tay tôi đều được cấu hình tỉ mỉ, tối ưu hóa hiệu năng tối đa, bảo mật cao và vận hành ổn định lâu dài.
            </p>
          </div>

          {/* Right Column: Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="p-6 flex flex-col justify-between h-40">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono tracking-wider uppercase">{stat.label}</span>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-foreground dark:text-white font-mono mt-4">
                    <Counter value={stat.value} />
                    <span className="text-cyan-500 font-sans">{stat.suffix}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mt-28 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground dark:text-white mb-3">Lịch Trình Phát Triển</h3>
            <p className="text-slate-500 text-sm">Chặng đường tích lũy kiến thức hệ thống, lập trình và vận hành dịch vụ IT.</p>
          </div>

          <div className="relative border-l border-card-border ml-4 md:ml-0 md:border-l-0 md:grid md:grid-cols-4 md:gap-8 pt-8">
            {/* Horizontal Timeline Connector for Desktop */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-violet-500/20 via-cyan-400/20 to-indigo-500/20 hidden md:block" />

            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-8 md:pl-0 pt-0 md:pt-6 mb-10 md:mb-0"
              >
                {/* Timeline node */}
                <div className="absolute top-0 left-[-6px] md:left-0 w-3 h-3 rounded-full bg-cyan-500 border border-card-border shadow-[0_0_8px_rgba(6,182,212,0.5)] z-10" />

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                    {item.year}
                  </span>
                  <h4 className="text-base font-bold text-foreground dark:text-white mt-2">{item.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
