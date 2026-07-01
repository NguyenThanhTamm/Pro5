"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Terminal, Shield, Network, Zap, CheckCircle, RefreshCw } from "lucide-react";

function CustomToggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer flex items-center shrink-0 ${
        checked ? "bg-cyan-500" : "bg-slate-700/60"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="w-4 h-4 rounded-full bg-white shadow-md block"
      />
    </button>
  );
}

interface PingNode {
  name: string;
  host: string;
  latency: number | null;
  status: "idle" | "pinging" | "done";
  color: string;
}

export function NetworkLab() {
  // Ping tool states
  const [pingNodes, setPingNodes] = useState<PingNode[]>([
    { name: "Hanoi Core Hub", host: "hn-core.tam-it.vn", latency: null, status: "idle", color: "text-emerald-400" },
    { name: "Singapore Gateway", host: "sg-edge-01.tam-it.vn", latency: null, status: "idle", color: "text-cyan-400" },
    { name: "Tokyo Edge Node", host: "tk-node-03.tam-it.vn", latency: null, status: "idle", color: "text-violet-400" },
  ]);
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditGrade, setAuditGrade] = useState<string | null>(null);

  // Topology Sandbox states
  const [wan2Active, setWan2Active] = useState(false);
  const [vpnActive, setVpnActive] = useState(false);
  const [backupActive, setBackupActive] = useState(false);
  const [throughput, setThroughput] = useState(500);

  // Calculate throughput based on active topologies
  useEffect(() => {
    let base = 500;
    if (wan2Active) base += 250; // Dual WAN aggregation
    if (vpnActive) base -= 35;  // Encryption overhead
    setThroughput(base);
  }, [wan2Active, vpnActive]);

  // Run audit simulation
  const runNetworkAudit = () => {
    setIsAuditing(true);
    setAuditGrade(null);
    
    // Reset nodes
    setPingNodes((prev) =>
      prev.map((node) => ({ ...node, latency: null, status: "idle" }))
    );

    // Step-by-step ping sequence
    let currentIdx = 0;

    const pingNext = () => {
      if (currentIdx >= pingNodes.length) {
        setIsAuditing(false);
        setAuditGrade("A+ // EXCELLENT");
        return;
      }

      setPingNodes((prev) => {
        const next = [...prev];
        next[currentIdx] = { ...next[currentIdx], status: "pinging" };
        return next;
      });

      setTimeout(() => {
        setPingNodes((prev) => {
          const next = [...prev];
          const mockLatencies = [4, 22, 38];
          next[currentIdx] = {
            ...next[currentIdx],
            status: "done",
            latency: mockLatencies[currentIdx] + Math.floor(Math.random() * 4),
          };
          return next;
        });

        currentIdx++;
        pingNext();
      }, 1200);
    };

    pingNext();
  };

  return (
    <section id="lab" className="relative py-28 overflow-hidden border-t border-card-border bg-slate-500/[0.01] dark:bg-black/[0.02]">
      {/* Glow backgrounds */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[-10%] w-[350px] h-[350px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-600 dark:text-violet-300">
            PHÒNG THÍ NGHIỆM MẠNG // INTERACTIVE LAB
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground dark:text-white">
            Tương Tác &{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Thử Nghiệm Mạng
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-lg mx-auto">
            Trực tiếp mô phỏng chuyển mạch WAN dự phòng, mã hóa đường truyền VPN và kiểm tra tốc độ ping tới máy chủ.
          </p>
        </div>

        {/* Lab Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Connection Ping Auditor */}
          <div className="lg:col-span-5 flex flex-col">
            <Card className="p-8 flex flex-col justify-between h-full bg-card-bg/60 dark:bg-card-bg/10 border-card-border backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-4 right-6 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">ICMP ENGINE ACTIVE</span>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground dark:text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-cyan-400" /> Live Ping Audit
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Kiểm tra độ trễ gói tin (RTT) từ vị trí của bạn tới các cổng phân phối mạng của anh Nguyễn Thanh Tâm.
                  </p>
                </div>

                {/* Radar Circle Scanning Animation */}
                <div className="flex justify-center py-6 relative">
                  <div className="w-24 h-24 rounded-full border border-cyan-500/20 flex items-center justify-center relative">
                    {isAuditing && (
                      <>
                        <span className="absolute inset-0 rounded-full border border-cyan-500/40 animate-ping" />
                        <span className="absolute inset-4 rounded-full border border-cyan-400/30 animate-pulse" style={{ animationDuration: '1s' }} />
                      </>
                    )}
                    <Network className={`w-8 h-8 ${isAuditing ? "text-cyan-400 animate-pulse" : "text-slate-500"}`} />
                  </div>
                </div>

                {/* Nodes List */}
                <div className="space-y-3 font-mono text-xs">
                  {pingNodes.map((node) => (
                    <div
                      key={node.name}
                      className="p-3.5 rounded-xl bg-slate-950/80 dark:bg-black/40 border border-card-border flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <span className="text-slate-400 text-[11px] block">{node.name}</span>
                        <span className="text-[9px] text-slate-600 font-bold">{node.host}</span>
                      </div>
                      <div>
                        {node.status === "idle" && <span className="text-slate-600 font-bold">IDLE</span>}
                        {node.status === "pinging" && (
                          <span className="text-cyan-400 font-bold animate-pulse">PINGING...</span>
                        )}
                        {node.status === "done" && (
                          <span className={`${node.color} font-bold`}>
                            {node.latency} ms
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button & Audit Grade Result */}
              <div className="mt-8 pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <Button
                  onClick={runNetworkAudit}
                  disabled={isAuditing}
                  variant="primary"
                  className="w-full sm:w-auto text-xs py-2.5 px-5 cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? "animate-spin" : ""}`} />
                  {isAuditing ? "ĐANG PING..." : "CHẠY KIỂM TRA PING"}
                </Button>

                {auditGrade && (
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 font-mono block">GRADE STATUS</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono uppercase">
                      {auditGrade}
                    </span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Right Side: Interactive Topology Sandbox */}
          <div className="lg:col-span-7 flex flex-col">
            <Card className="p-8 flex flex-col justify-between h-full bg-card-bg/60 dark:bg-card-bg/10 border-card-border backdrop-blur-xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-card-border">
                  <div>
                    <h3 className="text-lg font-bold text-foreground dark:text-white flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-violet-400" /> Network Sandbox Topology
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Kiến trúc kết nối LAN/WAN văn phòng. Bật tắt công tắc để cấu hình định tuyến.
                    </p>
                  </div>
                  
                  {/* Digital Throughput Monitor */}
                  <div className="text-right shrink-0 font-mono">
                    <span className="text-[9px] text-slate-500 block">THROUGHPUT</span>
                    <span className="text-xl font-bold text-cyan-400 dark:text-cyan-300">
                      {throughput} Mbps
                    </span>
                  </div>
                </div>

                {/* Interactive Toggles Row */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-card-border flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-slate-500 font-mono">WAN 2 FAILOVER</span>
                      <CustomToggle checked={wan2Active} onChange={setWan2Active} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 dark:text-white">Line VNPT Dự Phòng</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-card-border flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-slate-500 font-mono">WIREGUARD VPN</span>
                      <CustomToggle checked={vpnActive} onChange={setVpnActive} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 dark:text-white">Mã Hóa Từ Xa (WFH)</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-card-border flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] text-slate-500 font-mono">PROXMOX BACKUP</span>
                      <CustomToggle checked={backupActive} onChange={setBackupActive} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 dark:text-white">Sao Lưu NAS Synology</span>
                  </div>
                </div>

                {/* SVG Topology Visual Sandbox */}
                <div className="relative h-60 rounded-2xl bg-slate-950/90 dark:bg-black/40 border border-card-border flex items-center justify-center overflow-hidden">
                  <svg className="w-full h-full p-4" viewBox="0 0 340 180">
                    
                    {/* SVG Filters for glowing paths */}
                    <defs>
                      <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>
                    </defs>

                    {/* Dotted Static Paths */}
                    {/* WAN 1 to MikroTik */}
                    <line x1="40" y1="50" x2="110" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                    {/* WAN 2 to MikroTik */}
                    <line x1="40" y1="130" x2="110" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                    {/* MikroTik to Cisco Switch */}
                    <line x1="110" y1="90" x2="190" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                    {/* Cisco Switch to Proxmox */}
                    <line x1="190" y1="90" x2="270" y2="40" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                    {/* Cisco Switch to Remote Client VPN */}
                    <line x1="190" y1="90" x2="270" y2="140" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />
                    {/* Proxmox to NAS Synology */}
                    <line x1="270" y1="40" x2="310" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

                    {/* Dynamic Active Animated Paths */}
                    {/* WAN 1 Viettel - Always Active (Green) */}
                    <line x1="40" y1="50" x2="110" y2="90" stroke="#10b981" strokeWidth="1.8" strokeDasharray="5 8" className="animate-[marquee-left_4s_linear_infinite]" />
                    
                    {/* WAN 2 VNPT Failover Path (Cyan) */}
                    {wan2Active && (
                      <line x1="40" y1="130" x2="110" y2="90" stroke="#06b6d4" strokeWidth="1.8" strokeDasharray="5 8" className="animate-[marquee-left_4s_linear_infinite]" filter="url(#glow-cyan)" />
                    )}

                    {/* MikroTik to Switch Path (Cyan/Green) */}
                    <line x1="110" y1="90" x2="190" y2="90" stroke={wan2Active ? "#06b6d4" : "#10b981"} strokeWidth="1.8" strokeDasharray="6 8" className="animate-[marquee-left_3s_linear_infinite]" />

                    {/* Switch to Proxmox Server Path (Cyan) */}
                    <line x1="190" y1="90" x2="270" y2="40" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4 6" className="animate-[marquee-left_3.5s_linear_infinite]" />

                    {/* Remote Client VPN Tunnel Path (Violet) */}
                    {vpnActive && (
                      <line x1="190" y1="90" x2="270" y2="140" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="5 8" className="animate-[marquee-right_3s_linear_infinite]" />
                    )}

                    {/* Proxmox backup sync to Synology NAS Path (Emerald) */}
                    {backupActive && (
                      <line x1="270" y1="40" x2="310" y2="90" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 6" className="animate-[marquee-left_2.5s_linear_infinite]" />
                    )}

                    {/* Node Circles */}
                    {/* WAN 1 */}
                    <circle cx="40" cy="50" r="12" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="1.5" />
                    <text x="40" y="53" fontSize="7" fill="#10b981" textAnchor="middle" fontFamily="monospace" fontWeight="bold">WAN1</text>

                    {/* WAN 2 */}
                    <circle cx="40" cy="130" r="12" fill={wan2Active ? "rgba(6, 182, 212, 0.1)" : "rgba(255,255,255,0.02)"} stroke={wan2Active ? "#06b6d4" : "rgba(255,255,255,0.15)"} strokeWidth="1.5" />
                    <text x="40" y="133" fontSize="7" fill={wan2Active ? "#06b6d4" : "#64748b"} textAnchor="middle" fontFamily="monospace" fontWeight="bold">WAN2</text>

                    {/* MikroTik Router */}
                    <circle cx="110" cy="90" r="14" fill="rgba(6, 182, 212, 0.1)" stroke="#06b6d4" strokeWidth="1.5" />
                    <text x="110" y="93" fontSize="7" fill="#06b6d4" textAnchor="middle" fontFamily="monospace" fontWeight="bold">ROUTER</text>

                    {/* Cisco Core Switch */}
                    <circle cx="190" cy="90" r="14" fill="rgba(99, 102, 241, 0.1)" stroke="#6366f1" strokeWidth="1.5" />
                    <text x="190" y="93" fontSize="7" fill="#6366f1" textAnchor="middle" fontFamily="monospace" fontWeight="bold">SWITCH</text>

                    {/* Proxmox Node */}
                    <circle cx="270" cy="40" r="14" fill="rgba(163, 163, 163, 0.05)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                    <text x="270" y="43" fontSize="7" fill="#e2e8f0" textAnchor="middle" fontFamily="monospace" fontWeight="bold">PVE</text>

                    {/* VPN Remote Client */}
                    <circle cx="270" cy="140" r="14" fill={vpnActive ? "rgba(167, 139, 250, 0.1)" : "rgba(255,255,255,0.02)"} stroke={vpnActive ? "#a78bfa" : "rgba(255,255,255,0.15)"} strokeWidth="1.5" />
                    <text x="270" y="143" fontSize="7" fill={vpnActive ? "#a78bfa" : "#64748b"} textAnchor="middle" fontFamily="monospace" fontWeight="bold">VPN</text>

                    {/* Synology NAS */}
                    <circle cx="310" cy="90" r="14" fill={backupActive ? "rgba(16, 185, 129, 0.1)" : "rgba(255,255,255,0.02)"} stroke={backupActive ? "#10b981" : "rgba(255,255,255,0.15)"} strokeWidth="1.5" />
                    <text x="310" y="93" fontSize="7" fill={backupActive ? "#10b981" : "#64748b"} textAnchor="middle" fontFamily="monospace" fontWeight="bold">NAS</text>

                  </svg>
                </div>
              </div>

              {/* Secure status details */}
              <div className="mt-8 pt-4 border-t border-card-border flex items-center justify-between text-xs font-semibold text-slate-500 font-mono">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Shield className="w-4 h-4 text-emerald-500" /> Security State: 100% Locked
                </span>
                <a href="https://zalo.me/0336930692" target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">
                  LIÊN HỆ TƯ VẤN THIẾT KẾ &rarr;
                </a>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}
