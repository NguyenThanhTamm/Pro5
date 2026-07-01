"use client";

import React, { useState } from "react";
import { ArrowUp, Send, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate subscribe
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 5000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-background border-t border-card-border pt-24 pb-12 overflow-hidden text-slate-400">
      {/* Background neon glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[100px] bg-violet-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-card-border/60">
          
          {/* Brand Info & Systems Operational Badge */}
          <div className="md:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <span className="font-extrabold text-2xl tracking-tighter bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-400 bg-clip-text text-transparent group-hover:opacity-85 transition-opacity">
                TAM IT
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </a>
            
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Chuyên thiết lập hạ tầng mạng văn phòng LAN/WAN, cấu hình máy chủ Active Directory, ảo hóa hệ thống Proxmox và bảo trì Helpdesk định kỳ doanh nghiệp.
            </p>

            {/* Vercel-style operational status dot */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-mono text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
              ALL SYSTEMS OPERATIONAL
            </div>
          </div>

          {/* Service Links column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold text-foreground dark:text-white uppercase tracking-widest font-mono">Dịch Vụ</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Thi công mạng LAN</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Quản trị máy chủ DC</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Bảo trì IT văn phòng</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Thiết lập VPN WFH</a></li>
            </ul>
          </div>

          {/* Contact Details column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold text-foreground dark:text-white uppercase tracking-widest font-mono">Thông Tin Liên Hệ</h4>
            <div className="space-y-2.5 text-xs">
              <p className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-mono">HOTLINE / ZALO</span>
                <a href="https://zalo.me/0336930692" target="_blank" rel="noopener noreferrer" className="text-foreground dark:text-white hover:text-cyan-400 transition-colors font-mono font-bold mt-0.5">
                  033.693.0692
                </a>
              </p>
              <p className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-mono">GMAIL SUPPORT</span>
                <a href="mailto:ngthanhtam.it@gmail.com" className="text-foreground dark:text-white hover:text-cyan-400 transition-colors font-mono mt-0.5">
                  ngthanhtam.it@gmail.com
                </a>
              </p>
              <p className="flex flex-col">
                <span className="text-[9px] text-slate-500 font-mono">PHẠM VI HỖ TRỢ</span>
                <span className="text-slate-500 mt-0.5">Hỗ trợ Toàn quốc // Onsite & Remote</span>
              </p>
            </div>
          </div>

          {/* Newsletter column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold text-foreground dark:text-white uppercase tracking-widest font-mono">Nhận Báo Cáo Bảo Mật</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Cập nhật bản tin cảnh báo bảo mật hệ thống mạng và cẩm nang cấu hình Router MikroTik hằng tuần.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 items-center">
              <Input
                type="email"
                placeholder="Nhập email của bạn..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="text-xs text-foreground bg-black/5 dark:bg-white/[0.02] border-card-border"
              />
              <Button type="submit" variant="primary" className="py-2 px-3 rounded-full flex items-center justify-center shrink-0 cursor-pointer">
                <Send className="w-3.5 h-3.5 text-white" />
              </Button>
            </form>
            {subscribed && (
              <p className="text-[9px] text-emerald-400 font-mono flex items-center gap-1">
                <Check className="w-3 h-3" /> Đăng ký thành công!
              </p>
            )}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest text-center sm:text-left">
            &copy; 2026 TAM IT SERVICES. ALL RIGHTS RESERVED. DESIGNED FOR PERFORMANCE.
          </p>

          {/* Smooth Scroll To Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-500 hover:text-foreground dark:hover:text-white transition-colors cursor-pointer font-mono"
          >
            VỀ ĐẦU TRANG
            <span className="w-6 h-6 rounded-full bg-black/5 dark:bg-white/[0.02] border border-card-border flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:text-cyan-400 group-hover:border-cyan-400/50 transition-all duration-300">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
