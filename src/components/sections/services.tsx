"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Wifi,
  Server,
  Wrench,
  ShieldCheck,
  Cpu,
  Tv,
  Play,
  RotateCcw,
  CheckCircle,
  Terminal,
} from "lucide-react";

interface ServiceItem {
  id: number;
  icon: React.ElementType;
  title: string;
  description: string;
  glowColor: string;
  iconColor: string;
  gridClass: string;
  testLabel: string;
  testChecks: string[];
}

const services: ServiceItem[] = [
  {
    id: 1,
    icon: Wifi,
    title: "Thi Công & Cấu Hình Mạng (LAN/WAN)",
    description:
      "Tư vấn thiết kế sơ đồ mạng văn phòng, đi dây cáp Cat6 thẩm mỹ, lắp đặt tủ Rack chuyên nghiệp. Cấu hình gộp băng thông load-balancing Router MikroTik và phân chia VLAN Cisco.",
    glowColor: "rgba(6, 182, 212, 0.12)",
    iconColor: "text-cyan-500 dark:text-cyan-400",
    gridClass: "md:col-span-2",
    testLabel: "NETWORK FLOW DIAGNOSTIC",
    testChecks: [
      "Router: MikroTik CCR1009 online - 0% loss",
      "Bandwidth: 520 Mbps load-balanced Viettel/VNPT",
      "VLANs: Guest/Staff subnets isolated OK",
    ],
  },
  {
    id: 2,
    icon: Server,
    title: "Quản Trị Máy Chủ Server",
    description:
      "Triển khai hệ thống Windows Server (Active Directory, DNS, DHCP) và các máy chủ Linux Web/Mail phục vụ chia sẻ dữ liệu và vận hành hệ thống nội bộ.",
    glowColor: "rgba(139, 92, 246, 0.12)",
    iconColor: "text-violet-500 dark:text-violet-400",
    gridClass: "md:col-span-1",
    testLabel: "DOMAIN CONTROLLER SYNC",
    testChecks: [
      "DC: ActiveDirectory TAM-DC-01 online",
      "DNS: Sync records completed",
      "DHCP: Range leases active",
    ],
  },
  {
    id: 3,
    icon: Wrench,
    title: "Bảo Trì IT Doanh Nghiệp (Helpdesk)",
    description:
      "Hợp đồng bảo trì máy tính văn phòng hằng tháng. Khắc phục sự cố phần mềm Windows/macOS, kết nối máy in nội bộ, diệt virus và hỗ trợ Helpdesk nhanh chóng.",
    glowColor: "rgba(245, 158, 11, 0.12)",
    iconColor: "text-amber-500 dark:text-amber-400",
    gridClass: "md:col-span-1",
    testLabel: "HELPDESK SYSTEM HEALTH",
    testChecks: [
      "Antivirus: 100% clients clean",
      "Printers: LAN queues resolved",
      "Remote Support: Ticketing idle",
    ],
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "Thiết Lập VPN & Kết Nối Từ Xa",
    description:
      "Cấu hình đường truyền mã hóa VPN Site-to-Site giữa các văn phòng chi nhánh và thiết lập VPN Client (WireGuard, OpenVPN) bảo mật để nhân viên làm việc tại nhà.",
    glowColor: "rgba(99, 102, 241, 0.12)",
    iconColor: "text-indigo-500 dark:text-indigo-400",
    gridClass: "md:col-span-2",
    testLabel: "CRYPTOGRAPHIC TUNNEL GATEWAY",
    testChecks: [
      "Tunnel: WireGuard wg0 active",
      "Handshake: Success 14ms latency",
      "Encryption: ChaCha20-Poly1305 verified",
    ],
  },
  {
    id: 5,
    icon: Cpu,
    title: "Ảo Hóa & Lưu Trữ Dữ Liệu",
    description:
      "Cài đặt cụm máy chủ ảo hóa Proxmox VE, VMware ESXi chạy nhiều HĐH độc lập. Setup thiết bị NAS Synology/TrueNAS và lịch trình sao lưu dữ liệu tự động.",
    glowColor: "rgba(16, 185, 129, 0.12)",
    iconColor: "text-emerald-500 dark:text-emerald-400",
    gridClass: "md:col-span-2",
    testLabel: "STORAGE POOL & HYPERVISOR SCAN",
    testChecks: [
      "TrueNAS: RAID-Z2 pools healthy",
      "Uptime: Proxmox VMs 99.98%",
      "Backup: Synology delta sync complete",
    ],
  },
  {
    id: 6,
    icon: Tv,
    title: "Camera Giám Sát & Tổng Đài IP",
    description:
      "Lắp đặt hệ thống camera an ninh CCTV độ nét cao lưu trữ tập trung và tích hợp tổng đài điện thoại bàn IP Phone Grandstream liên lạc nội bộ.",
    glowColor: "rgba(244, 63, 94, 0.12)",
    iconColor: "text-rose-500 dark:text-rose-400",
    gridClass: "md:col-span-1",
    testLabel: "CCTV & TELEPHONY STATUS",
    testChecks: [
      "Hikvision: NVR 16 channels active",
      "VoIP PBX: SIP trunks online",
      "Storage: NAS remaining 4.2TB",
    ],
  },
];

export function Services() {
  const [testStates, setTestStates] = useState<{
    [key: number]: { status: "idle" | "testing" | "done"; progress: number };
  }>({});

  const startTest = (id: number) => {
    setTestStates((prev) => ({
      ...prev,
      [id]: { status: "testing", progress: 0 },
    }));
  };

  useEffect(() => {
    const activeTests = Object.keys(testStates).filter(
      (key) => testStates[Number(key)]?.status === "testing"
    );

    if (activeTests.length === 0) return;

    const interval = setInterval(() => {
      setTestStates((prev) => {
        const next = { ...prev };
        activeTests.forEach((keyStr) => {
          const key = Number(keyStr);
          const current = prev[key];
          if (current && current.progress < 100) {
            const nextProgress = Math.min(current.progress + 20, 100);
            next[key] = {
              status: nextProgress === 100 ? "done" : "testing",
              progress: nextProgress,
            };
          } else if (current && current.progress === 100) {
            next[key] = {
              status: "done",
              progress: 100,
            };
          }
        });
        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [testStates]);

  return (
    <section id="services" className="relative py-28 overflow-hidden border-t border-card-border">
      {/* Muted background gradients */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
            DỊCH VỤ HẠ TẦNG IT // CHUYÊN NGHIỆP
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground dark:text-white">
            Danh Mục Dịch Vụ{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Kỹ Thuật
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Hạ tầng mạng chịu tải cao, máy chủ vận hành mượt mà, và bảo trì IT văn phòng định kỳ chuyên sâu.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {services.map((service, idx) => {
            const Icon = service.icon;
            const state = testStates[service.id] || { status: "idle", progress: 0 };
            
            return (
              <motion.div
                key={service.id}
                className={`${service.gridClass} flex`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  glowColor={service.glowColor}
                  className="w-full p-8 flex flex-col justify-between group relative overflow-hidden bg-card-bg/50 dark:bg-card-bg/15 border-card-border hover:border-slate-400/20 dark:hover:border-white/10"
                >
                  <div className="space-y-6">
                    {/* Header: Badge + Icon */}
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-black/5 dark:bg-white/[0.03] border border-card-border flex items-center justify-center">
                        <Icon className={`w-5.5 h-5.5 ${service.iconColor} group-hover:scale-105 transition-transform duration-300`} />
                      </div>
                      <span className="font-mono text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        SERVICE 0{service.id}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-bold text-foreground dark:text-white mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Interactive Graphics Enclaves */}

                    {/* Card 1: LAN/WAN Network Path SVG */}
                    {service.id === 1 && (
                      <div className="relative h-28 rounded-2xl bg-slate-950/90 dark:bg-black/40 border border-card-border flex items-center justify-center overflow-hidden">
                        <svg className="w-full h-full p-4" viewBox="0 0 200 60">
                          {/* Dotted network lines */}
                          <path
                            d="M 20 30 L 70 30 M 70 30 L 120 15 M 70 30 L 120 45 M 120 15 L 180 15 M 120 45 L 180 45"
                            fill="none"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="1"
                          />
                          {/* Animated active paths */}
                          {(state.status === "testing" || state.status === "done") && (
                            <path
                              d="M 20 30 L 70 30 M 70 30 L 120 15 M 70 30 L 120 45 M 120 15 L 180 15 M 120 45 L 180 45"
                              fill="none"
                              stroke="#06b6d4"
                              strokeWidth="1.2"
                              strokeDasharray="4 8"
                              className="animate-[marquee-left_4s_linear_infinite]"
                            />
                          )}
                          {/* Nodes */}
                          <circle cx="20" cy="30" r="4" fill="#6366f1" />
                          <circle cx="70" cy="30" r="4" fill="#06b6d4" />
                          <circle cx="120" cy="15" r="4" fill="#a78bfa" />
                          <circle cx="120" cy="45" r="4" fill="#10b981" />
                          <circle cx="180" cy="15" r="3" fill="#64748b" />
                          <circle cx="180" cy="45" r="3" fill="#64748b" />

                          {/* Node labels */}
                          <text x="20" y="22" fontSize="6" fill="#64748b" textAnchor="middle" fontFamily="monospace">WAN</text>
                          <text x="70" y="22" fontSize="6" fill="#06b6d4" textAnchor="middle" fontFamily="monospace">CORE</text>
                          <text x="126" y="17" fontSize="6" fill="#64748b" fontFamily="monospace">LAN</text>
                          <text x="126" y="47" fontSize="6" fill="#64748b" fontFamily="monospace">Wi-Fi</text>
                        </svg>
                      </div>
                    )}

                    {/* Card 4: VPN Site-to-Site Connection SVG */}
                    {service.id === 4 && (
                      <div className="relative h-28 rounded-2xl bg-slate-950/90 dark:bg-black/40 border border-card-border flex items-center justify-center overflow-hidden">
                        <svg className="w-full h-full p-4" viewBox="0 0 200 60">
                          {/* VPN Tunnel Box */}
                          <rect x="50" y="15" width="100" height="30" rx="6" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                          
                          {/* Connection Lines */}
                          <line x1="15" y1="30" x2="50" y2="30" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                          <line x1="150" y1="30" x2="185" y2="30" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                          {/* Encrypted flow indicator */}
                          {(state.status === "testing" || state.status === "done") && (
                            <>
                              <line x1="15" y1="30" x2="185" y2="30" stroke="#8b5cf6" strokeWidth="1.2" strokeDasharray="3 6" className="animate-[marquee-left_3s_linear_infinite]" />
                              <rect x="50" y="15" width="100" height="30" rx="6" fill="none" stroke="#8b5cf6" strokeWidth="1" className="animate-pulse" />
                            </>
                          )}

                          <circle cx="15" cy="30" r="4" fill="#a78bfa" />
                          <circle cx="185" cy="30" r="4" fill="#a78bfa" />
                          <text x="100" y="33" fontSize="7" fill="#a78bfa" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
                            {state.status === "done" ? "SECURED (AES-GCM)" : "IPSEC / WIREGUARD"}
                          </text>
                        </svg>
                      </div>
                    )}

                    {/* Card 5: Proxmox Nodes Uptime list */}
                    {service.id === 5 && (
                      <div className="h-28 rounded-2xl bg-slate-950/90 dark:bg-black/40 border border-card-border p-4 flex flex-col justify-between font-mono text-[9px] text-slate-400">
                        <div className="flex justify-between items-center pb-1.5 border-b border-white/[0.04]">
                          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Proxmox Hypervisor
                          </span>
                          <span className="text-[8px] text-slate-500">2 NODES ACTIVE</span>
                        </div>
                        <div className="space-y-1.5 mt-2">
                          <div className="flex justify-between">
                            <span>VM101_AD-DC</span>
                            <span className="text-emerald-400">Online // Uptime 99%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>VM102_Postgres</span>
                            <span className="text-emerald-400">Online // Uptime 100%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Diagnostic Monospace Terminal Console */}
                  <div className="mt-6 p-4 rounded-2xl bg-slate-950 border border-card-border font-mono text-[10px]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                        {service.testLabel}
                      </span>
                      {state.status === "idle" && (
                        <button
                          onClick={() => startTest(service.id)}
                          className="text-[9px] font-extrabold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-2.5 h-2.5" /> CHẠY THỬ
                        </button>
                      )}
                      {state.status === "testing" && (
                        <span className="text-[9px] text-yellow-500 animate-pulse font-bold">
                          CONNECTING {state.progress}%
                        </span>
                      )}
                      {state.status === "done" && (
                        <button
                          onClick={() => startTest(service.id)}
                          className="text-[9px] font-extrabold text-emerald-500 flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> LÀM LẠI
                        </button>
                      )}
                    </div>

                    {/* Small loader line */}
                    {state.status === "testing" && (
                      <div className="w-full bg-white/[0.04] h-1 rounded-full overflow-hidden mt-1.5 mb-2">
                        <div
                          className="bg-cyan-400 h-full rounded-full transition-all duration-150"
                          style={{ width: `${state.progress}%` }}
                        />
                      </div>
                    )}

                    {/* Command response checklist */}
                    <AnimatePresence>
                      {state.status === "done" && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="space-y-1.5 pt-2 border-t border-white/[0.05] text-[9px] text-slate-400 leading-normal"
                        >
                          {service.testChecks.map((check, checkIdx) => (
                            <p key={checkIdx} className="flex items-center gap-1.5">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span>{check}</span>
                            </p>
                          ))}
                          <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px]">
                            [SYS-OK] VERIFIED 100%
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {state.status === "idle" && (
                      <p className="text-[9px] text-slate-500 italic">
                        $ tam-it --diagnostic --mode=quick
                      </p>
                    )}
                  </div>

                  {/* Zalo redirection link */}
                  <a
                    href="https://zalo.me/0336930692"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 pt-4 border-t border-card-border flex items-center justify-between text-xs font-semibold text-slate-400 dark:text-slate-500 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors duration-300"
                  >
                    <span>YÊU CẦU DỊCH VỤ NÀY</span>
                    <span className="translate-x-0 group-hover:translate-x-1.5 transition-transform">&rarr;</span>
                  </a>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
