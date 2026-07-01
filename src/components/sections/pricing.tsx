"use client";

import React, { useState } from "react";
import { Check, Flame, Zap, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PricingPlan {
  name: string;
  desc: string;
  priceMonthly: number;
  priceAnnual: number;
  features: string[];
  ctaText: string;
  isPopular: boolean;
  glowColor: string;
  icon: React.ElementType;
}

const plans: PricingPlan[] = [
  {
    name: "Gói Hỗ Trợ Lẻ",
    desc: "Khắc phục các sự cố phần mềm nhỏ, cấu hình server cơ bản hoặc fix bug lẻ.",
    priceMonthly: 19,
    priceAnnual: 15,
    features: [
      "Hỗ trợ giải quyết 1 sự cố/lần",
      "Cấu hình server cơ bản",
      "Fix bug ứng dụng React/NodeJS lẻ",
      "Thời gian phản hồi trong 24h",
      "Hỗ trợ qua Email / Chat",
    ],
    ctaText: "Đặt Lịch Ngay",
    isPopular: false,
    glowColor: "rgba(99, 102, 241, 0.12)",
    icon: Zap,
  },
  {
    name: "Standard Project",
    desc: "Đồng hành quản trị dự án, tối ưu hóa code và vá lỗi hệ thống khẩn cấp.",
    priceMonthly: 49,
    priceAnnual: 39,
    features: [
      "Hỗ trợ không giới hạn số lỗi/bug",
      "Tối ưu hóa tốc độ tải trang & SEO",
      "Bảo trì định kỳ máy chủ hằng tháng",
      "Setup tự động hóa CI/CD Deploy",
      "Backup dữ liệu tự động hằng ngày",
      "Phản hồi ưu tiên trong 4h",
    ],
    ctaText: "Chọn Standard",
    isPopular: true,
    glowColor: "rgba(139, 92, 246, 0.2)",
    icon: Flame,
  },
  {
    name: "Enterprise SysOps",
    desc: "Hạ tầng lớn, kiểm tra bảo mật chuyên sâu và cam kết uptime SLA 99.9%.",
    priceMonthly: 199,
    priceAnnual: 159,
    features: [
      "Quản lý toàn bộ hạ tầng mạng/cloud",
      "Cam kết bảo mật chống xâm nhập",
      "Tư vấn kiến trúc hệ thống lớn",
      "Gia cố tường lửa, chống DDOS",
      "Kênh liên lạc Slack riêng 24/7",
      "Thời gian phản hồi dưới 15 phút",
    ],
    ctaText: "Liên Hệ Doanh Nghiệp",
    isPopular: false,
    glowColor: "rgba(6, 182, 212, 0.12)",
    icon: ShieldCheck,
  },
];

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  return (
    <section id="pricing" className="relative py-28 overflow-hidden border-t border-card-border">
      {/* Glow backgrounds */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
            BẢNG GIÁ DỊCH VỤ
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground dark:text-white">
            Chi Phí Tối Ưu Cho{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Mọi Dự Án
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base">
            Không phí ẩn phát sinh. Hợp đồng rõ ràng. Thay đổi gói hoặc hủy bất kỳ lúc nào bạn muốn.
          </p>

          {/* Toggle button */}
          <div className="flex items-center justify-center pt-4">
            <div className="relative flex items-center p-1 rounded-full bg-black/5 dark:bg-white/[0.02] border border-card-border backdrop-blur-md">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative z-10 px-5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  billingCycle === "monthly" ? "text-foreground dark:text-white" : "text-slate-400 hover:text-foreground dark:hover:text-white"
                }`}
              >
                Theo Tháng
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`relative z-10 px-5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  billingCycle === "annual" ? "text-foreground dark:text-white" : "text-slate-400 hover:text-foreground dark:hover:text-white"
                }`}
              >
                Theo Năm (Tiết kiệm 20%)
              </button>

              {/* Slider highlight */}
              <span
                className="absolute top-1 bottom-1 rounded-full bg-white/40 dark:bg-white/10 border border-white/5 transition-all duration-300 ease-out"
                style={{
                  left: billingCycle === "monthly" ? "4px" : "100px",
                  width: billingCycle === "monthly" ? "92px" : "175px",
                }}
              />
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceAnnual;
            return (
              <Card
                key={plan.name}
                glowColor={plan.glowColor}
                className={`relative p-8 flex flex-col justify-between border-card-border hover:border-slate-300 dark:hover:border-white/20 h-full ${
                  plan.isPopular ? "animate-border-glow border-2" : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 text-[10px] font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                    PHỔ BIẾN NHẤT
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Icon and Name */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-foreground dark:text-white">{plan.name}</span>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-black/5 dark:bg-white/[0.02] border border-card-border ${
                      plan.isPopular ? "text-violet-500" : "text-slate-400"
                    }`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-foreground dark:text-white font-mono">${price}</span>
                      <span className="text-xs text-slate-500 font-mono">/ tháng</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">{plan.desc}</p>
                  </div>

                  <hr className="border-card-border" />

                  {/* Features List */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <Check className="w-4.5 h-4.5 text-cyan-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action button */}
                <div className="pt-8">
                  <Button
                    onClick={() => window.open("https://zalo.me/0336930692", "_blank")}
                    variant={plan.isPopular ? "primary" : "glass"}
                    className="w-full py-3.5 text-xs cursor-pointer"
                  >
                    {plan.ctaText}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
