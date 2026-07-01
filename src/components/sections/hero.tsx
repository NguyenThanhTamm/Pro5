"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Server, Database, Code, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const words = ["Hệ Thống Mạng", "Thiết Lập Server", "Bảo Trì Office IT", "Tường Lửa VPN"];

export function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Live telemetry states (networking specific)
  const [bandwidth, setBandwidth] = useState(148.5);
  const [activeDevices, setActiveDevices] = useState(88);
  
  // Mouse spotlight state
  const heroRef = useRef<HTMLDivElement>(null);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHoveringHero, setIsHoveringHero] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
      }, 80);
    }

    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  // Telemetry fluctuation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setBandwidth((prev) => {
        const delta = (Math.random() - 0.5) * 15;
        const next = parseFloat((prev + delta).toFixed(1));
        return next < 100 ? 110.2 : next > 300 ? 285.5 : next;
      });
      setActiveDevices((prev) => {
        const delta = Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        const next = prev + delta;
        return next < 70 ? 75 : next > 120 ? 115 : next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlightPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHoveringHero(true)}
      onMouseLeave={() => setIsHoveringHero(false)}
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic mouse spotlight */}
      <div
        className="absolute rounded-full blur-[110px] pointer-events-none transition-opacity duration-500 bg-violet-600/[0.04] dark:bg-violet-500/[0.07] -z-10"
        style={{
          width: "450px",
          height: "450px",
          left: `${spotlightPos.x - 225}px`,
          top: `${spotlightPos.y - 225}px`,
          opacity: isHoveringHero ? 1 : 0,
        }}
      />

      {/* Background glow highlights */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-violet-600/10 via-indigo-600/5 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
        {/* Left Side: Typography and CTAs */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card-bg border border-card-border backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-500 dark:text-cyan-300">
              Nguyen Thanh Tam IT Services
            </span>
          </motion.div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground dark:text-white">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block"
            >
              Hỗ Trợ Toàn Diện
            </motion.span>
            <span className="block h-[1.2em] bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 dark:from-violet-400 dark:via-indigo-300 dark:to-cyan-400 bg-clip-text text-transparent">
              {currentText}
              <span className="inline-block w-[3px] h-[0.8em] ml-1 bg-cyan-400 animate-pulse align-middle" />
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Giải quyết triệt để mọi vấn đề kỹ thuật và dự án công nghệ của bạn. Từ lập trình ứng dụng tối tân, setup hạ tầng máy chủ, cấu hình mạng, đến bảo mật và tối ưu hóa hệ thống.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a href="https://zalo.me/0336930692" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto py-3.5 px-7 cursor-pointer">
                Get Support
                <ArrowRight className="w-4 h-4 ml-1 text-white" />
              </Button>
            </a>
            <a href="#services" className="w-full sm:w-auto">
              <Button variant="glass" className="w-full sm:w-auto py-3.5 px-7">
                <Play className="w-4 h-4 mr-1 text-cyan-500 dark:text-cyan-400 fill-cyan-500/10" />
                Dịch Vụ IT
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right Side: Floating Interactive Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Dashboard Card */}
          <div className="relative rounded-2xl bg-card-bg border border-card-border backdrop-blur-xl shadow-2xl p-6 overflow-hidden animate-float">
            {/* Header Dots */}
            <div className="flex items-center gap-2 mb-6 border-b border-card-border pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-xs text-slate-400 dark:text-slate-500 ml-4 font-mono">tam-it-router-config.rsc</span>
            </div>

            {/* Dashboard Mock Body */}
            <div className="space-y-6">
              {/* Telemetry Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/[0.02] dark:bg-white/[0.01] border border-card-border flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 text-xs font-mono">
                    <span>BANDWIDTH</span>
                    <Server className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                  </div>
                  <span className="text-2xl font-bold mt-2 text-foreground dark:text-white font-mono transition-all duration-500">
                    {bandwidth} Mbps
                  </span>
                  <div className="w-full bg-black/5 dark:bg-white/[0.05] h-1.5 rounded-full overflow-hidden mt-3">
                    <div
                      className="bg-gradient-to-r from-violet-600 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.min(bandwidth / 3, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/[0.02] dark:bg-white/[0.01] border border-card-border flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 text-xs font-mono">
                    <span>ACTIVE DEVICES</span>
                    <Database className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                  </div>
                  <span className="text-2xl font-bold mt-2 text-foreground dark:text-white font-mono transition-all duration-500">
                    {activeDevices}
                  </span>
                  <div className="w-full bg-black/5 dark:bg-white/[0.05] h-1.5 rounded-full overflow-hidden mt-3">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.min(activeDevices - 20, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Router Config Script Code Snippet */}
              <div className="p-4 rounded-xl bg-slate-900/90 dark:bg-black/40 border border-card-border font-mono text-[9px] leading-relaxed text-slate-300 space-y-2">
                <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 mb-2 text-[10px] text-slate-400 dark:text-slate-500">
                  <span>tam-mikrotik-route.rsc</span>
                  <Code className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <p className="text-slate-500"># Cấu hình RouterOS VLANs & NAT</p>
                <p className="text-violet-400">/interface vlan</p>
                <p className="pl-2">add name=<span className="text-cyan-300">VLAN10-Staff</span> vlan-id=<span className="text-orange-300">10</span> interface=bridge-local</p>
                <p className="pl-2">add name=<span className="text-cyan-300">VLAN20-Guest</span> vlan-id=<span className="text-orange-300">20</span> interface=bridge-local</p>
                <p className="text-violet-400">/ip address</p>
                <p className="pl-2">add address=<span className="text-cyan-300">192.168.10.1/24</span> interface=VLAN10-Staff</p>
                <p className="text-violet-400">/ip firewall nat</p>
                <p className="pl-2">add action=masquerade chain=srcnat out-interface=ether1-viettel</p>
              </div>

              {/* Connection Status Footer */}
              <div className="flex items-center justify-between text-xs border-t border-card-border pt-4 text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" /> WAN Failover Active
                </span>
                <span className="font-mono text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" /> ONLINE
                </span>
              </div>
            </div>
          </div>

          {/* Glowing backdrops */}
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-violet-500/10 rounded-full blur-xl animate-pulse" />
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
