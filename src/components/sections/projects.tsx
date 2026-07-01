"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Shield, Cpu, TrendingUp, X, ExternalLink, Code } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 1. Stateful Zenith Mockup: Fluctuate Router Traffic & QoS Simulation
function ZenithMockup() {
  const [viettelLoad, setViettelLoad] = useState(65);
  const [vnptLoad, setVnptLoad] = useState(25);
  const [qosActive, setQosActive] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    if (isSimulating) return;
    const interval = setInterval(() => {
      setViettelLoad((prev) => Math.max(55, Math.min(78, Math.floor(prev + (Math.random() - 0.5) * 6))));
      setVnptLoad((prev) => Math.max(15, Math.min(35, Math.floor(prev + (Math.random() - 0.5) * 5))));
    }, 1500);
    return () => clearInterval(interval);
  }, [isSimulating]);

  const triggerSpike = () => {
    setIsSimulating(true);
    setViettelLoad(98);
    setVnptLoad(82);
    setQosActive(true);
    setTimeout(() => {
      setQosActive(false);
      setIsSimulating(false);
      setViettelLoad(60);
      setVnptLoad(28);
    }, 4500);
  };

  return (
    <div className="w-full h-full bg-slate-950 border border-card-border rounded-2xl p-5 flex flex-col justify-between font-mono text-[10px] text-slate-400 overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 shrink-0">
        <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
          <Cpu className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '10s' }} /> 
          mikrotik-core-router
        </span>
        <span className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
          <span className="w-1.2 h-1.2 rounded-full bg-emerald-400 animate-ping inline-block" />
          SYS: ACTIVE
        </span>
      </div>

      <div className="flex-1 my-3 space-y-2.5">
        <div className="space-y-0.5">
          <div className="flex justify-between text-[9px] text-slate-500">
            <span>ether1-viettel-wan (Primary)</span>
            <span className={viettelLoad > 90 ? "text-rose-400 font-bold" : "text-slate-400"}>{viettelLoad}% Load</span>
          </div>
          <div className="w-full bg-white/[0.03] h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${viettelLoad > 90 ? "bg-rose-500" : "bg-cyan-500"}`} 
              style={{ width: `${viettelLoad}%` }} 
            />
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="flex justify-between text-[9px] text-slate-500">
            <span>ether2-vnpt-wan (Backup)</span>
            <span className={vnptLoad > 80 ? "text-rose-400 font-bold" : "text-slate-400"}>{vnptLoad}% Load</span>
          </div>
          <div className="w-full bg-white/[0.03] h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${vnptLoad > 80 ? "bg-rose-500" : "bg-indigo-500"}`} 
              style={{ width: `${vnptLoad}%` }} 
            />
          </div>
        </div>

        {qosActive ? (
          <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[9px] animate-pulse flex items-center gap-1 justify-center font-bold">
            ⚠️ QoS ACTIVE: PRIORITIZING VoIP & MEETINGS
          </div>
        ) : (
          <div className="text-[9px] text-slate-600 italic text-center">
            Mạng ổn định // Thiết bị kết nối: 247
          </div>
        )}
      </div>

      <button
        onClick={triggerSpike}
        disabled={isSimulating}
        className="w-full py-2 rounded-xl bg-white/[0.03] border border-card-border hover:bg-cyan-500/10 hover:text-cyan-400 transition-all cursor-pointer font-bold uppercase text-[9px]"
      >
        {isSimulating ? "ĐANG TẠO TẢI GIẢ LẬP..." : "TĂNG TẢI TRUY CẬP (SPIKE)"}
      </button>
    </div>
  );
}

// 2. Stateful Krypton Mockup: Systems CLI compilation & backups
function KryptonMockup() {
  const [vmStatus, setVmStatus] = useState<"Stopped" | "Starting" | "Running">("Stopped");
  const [ramUsed, setRamUsed] = useState(12);

  const startDatabaseVM = () => {
    setVmStatus("Starting");
    setTimeout(() => {
      setVmStatus("Running");
      setRamUsed(16);
    }, 1800);
  };

  return (
    <div className="w-full h-full bg-slate-950 border border-card-border rounded-2xl p-5 flex flex-col justify-between font-mono text-[10px] text-slate-300 overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 shrink-0">
        <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider">PROXMOX VE - NODE 01</span>
        <span className="text-slate-500 text-[9px]">RAM: {ramUsed}GB / 32GB</span>
      </div>

      {/* VM List */}
      <div className="flex-1 my-3 space-y-2">
        <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <span className="text-slate-400">100: WinServer-AD</span>
          <span className="text-emerald-400 font-bold text-[9px]">● RUNNING</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <span className="text-slate-400">101: TrueNAS-File</span>
          <span className="text-emerald-400 font-bold text-[9px]">● RUNNING</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <span className="text-slate-400">102: Postgres-DB</span>
          {vmStatus === "Stopped" && <span className="text-slate-500 font-bold text-[9px]">○ STOPPED</span>}
          {vmStatus === "Starting" && <span className="text-cyan-400 font-bold text-[9px] animate-pulse">⚡ STARTING...</span>}
          {vmStatus === "Running" && <span className="text-emerald-400 font-bold text-[9px]">● RUNNING</span>}
        </div>
      </div>

      {vmStatus === "Stopped" ? (
        <button
          onClick={startDatabaseVM}
          className="w-full py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 text-cyan-400 transition-all cursor-pointer font-bold text-[9px]"
        >
          KÍCH HOẠT DATABASE SERVER (VM 102)
        </button>
      ) : (
        <div className="py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-center font-bold text-[9px] uppercase">
          TẤT CẢ VMS HOẠT ĐỘNG KHỎE MẠNH
        </div>
      )}
    </div>
  );
}

// 3. Stateful Hyperion Mockup: NAS Storage Volume Graph
function HyperionMockup() {
  const [vpnConnected, setVpnConnected] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "[SYSTEM] Snort IDS service listening on WAN...",
    "[FIREWALL] Policy rules loaded (3 blocked ports)"
  ]);

  const toggleVpn = () => {
    if (vpnConnected) {
      setVpnConnected(false);
      setLogs((prev) => [...prev, "[VPN] Branch Tunnel Offline."]);
    } else {
      setVpnConnected(true);
      setLogs((prev) => [...prev, "[VPN] WireGuard handshake: Ketoan.Branch connected successfully."]);
    }
  };

  return (
    <div className="w-full h-full bg-slate-950 border border-card-border rounded-2xl p-5 flex flex-col justify-between font-mono text-[10px] text-slate-400 overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/[0.05] pb-2 shrink-0">
        <span className="flex items-center gap-1.5 text-rose-500 font-bold">
          <Shield className="w-3.5 h-3.5" /> 
          pfsense-firewall
        </span>
        <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-bold ${vpnConnected ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-amber-500/10 border border-amber-500/20 text-amber-400"}`}>
          {vpnConnected ? "TUNNEL ACTIVE" : "WAN SECURED"}
        </span>
      </div>

      {/* Logs and Users */}
      <div className="flex-1 my-3 space-y-2 text-[9px] overflow-hidden">
        <div className="space-y-1">
          <span className="text-slate-500 font-bold">ATTACK DETECTOR (SNORT):</span>
          <p className="text-rose-400 font-mono">⚠️ Blocked 185.14.92.10 on SSH Port 22</p>
        </div>
        
        <div className="space-y-1 border-t border-white/[0.03] pt-2">
          <span className="text-slate-500 font-bold">WIREGUARD VPN USERS:</span>
          <div className="flex items-center justify-between">
            <span>- Ketoan.Branch (10.8.0.5)</span>
            <span className={vpnConnected ? "text-emerald-400 font-bold" : "text-slate-600"}>
              {vpnConnected ? "CONNECTED" : "OFFLINE"}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={toggleVpn}
        className="w-full py-2 rounded-xl bg-white/[0.03] border border-card-border hover:bg-rose-500/10 hover:text-rose-400 transition-all cursor-pointer font-bold text-[9px]"
      >
        {vpnConnected ? "NGẮT KẾT NỐI VPN" : "KÍCH HOẠT VPN SITE-TO-SITE"}
      </button>
    </div>
  );
}

// 4. Stateful Vesper Mockup: Secure key scanning count
function VesperMockup() {
  const [activeTab, setActiveTab] = useState<"cctv" | "phone">("cctv");
  const [typedDigits, setTypedDigits] = useState("");
  const [callActive, setCallActive] = useState(false);

  const dialDigit = (digit: string) => {
    if (callActive) return;
    setTypedDigits((prev) => (prev.length < 8 ? prev + digit : prev));
  };

  const handleCall = () => {
    if (!typedDigits) return;
    setCallActive(true);
    setTimeout(() => {
      setCallActive(false);
      setTypedDigits("");
    }, 4000);
  };

  return (
    <div className="w-full h-full bg-slate-950 border border-card-border rounded-2xl p-5 flex flex-col justify-between font-mono text-[10px] text-slate-400 overflow-hidden">
      {/* Tabs */}
      <div className="flex justify-between border-b border-white/[0.05] pb-2 shrink-0">
        <button 
          onClick={() => setActiveTab("cctv")} 
          className={`px-3 py-1 rounded-md text-[9px] font-bold cursor-pointer transition-colors ${activeTab === "cctv" ? "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400" : "hover:text-white"}`}
        >
          CCTV FEEDS
        </button>
        <button 
          onClick={() => setActiveTab("phone")} 
          className={`px-3 py-1 rounded-md text-[9px] font-bold cursor-pointer transition-colors ${activeTab === "phone" ? "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400" : "hover:text-white"}`}
        >
          VOIP DIALER
        </button>
      </div>

      {/* CCTV View */}
      {activeTab === "cctv" && (
        <div className="flex-1 my-3 grid grid-cols-2 gap-2">
          <div className="relative rounded-xl border border-white/[0.03] overflow-hidden bg-black/60 aspect-video flex items-center justify-center">
            <span className="absolute top-1.5 left-1.5 text-[8px] bg-black/70 px-1 py-0.2 rounded text-white font-bold">CAM1: GATE</span>
            <div className="w-3.5 h-3.5 border border-emerald-400/50 rounded flex items-center justify-center animate-pulse">
              <div className="w-1.2 h-1.2 rounded-full bg-emerald-400" />
            </div>
          </div>
          <div className="relative rounded-xl border border-white/[0.03] overflow-hidden bg-black/60 aspect-video flex items-center justify-center">
            <span className="absolute top-1.5 left-1.5 text-[8px] bg-black/70 px-1 py-0.2 rounded text-white font-bold">CAM2: SERVER</span>
            <span className="text-[8px] text-cyan-400 animate-pulse font-bold">AI: SECURED</span>
          </div>
          <div className="relative rounded-xl border border-white/[0.03] overflow-hidden bg-black/60 aspect-video flex items-center justify-center">
            <span className="absolute top-1.5 left-1.5 text-[8px] bg-black/70 px-1 py-0.2 rounded text-white font-bold">CAM3: OFFICE</span>
            <div className="w-full px-2 border border-red-500/30 bg-red-500/5 text-[7px] text-red-500 text-center font-bold animate-pulse">
              🚨 DETECTED: MOTION
            </div>
          </div>
          <div className="relative rounded-xl border border-white/[0.03] overflow-hidden bg-black/60 aspect-video flex items-center justify-center">
            <span className="absolute top-1.5 left-1.5 text-[8px] bg-black/70 px-1 py-0.2 rounded text-white font-bold">CAM4: LOBBY</span>
            <span className="text-[8px] text-slate-600 font-bold">STATIC</span>
          </div>
        </div>
      )}

      {/* VoIP Dialer View */}
      {activeTab === "phone" && (
        <div className="flex-1 my-3 flex gap-3 items-stretch">
          <div className="w-1/2 flex flex-col justify-between p-2 rounded-xl bg-black/40 border border-white/[0.03]">
            <div className="bg-slate-900 p-2 rounded-md border border-white/[0.02] text-center font-bold text-[11px] h-7 text-white font-mono flex items-center justify-center">
              {callActive ? "DIALING..." : typedDigits || "NHẬP SỐ..."}
            </div>
            {callActive ? (
              <span className="text-[8px] text-emerald-400 animate-pulse text-center font-bold block">CALL IN PROGRESS</span>
            ) : (
              <button 
                onClick={handleCall}
                disabled={!typedDigits}
                className="w-full py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 text-[9px] font-bold cursor-pointer"
              >
                CALL EXT
              </button>
            )}
          </div>
          <div className="w-1/2 grid grid-cols-3 gap-1 shrink-0 text-center font-bold">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((d) => (
              <button 
                key={d} 
                onClick={() => dialDigit(d)}
                className="py-1 rounded bg-white/[0.02] border border-white/[0.04] text-[9px] hover:bg-white/[0.08] cursor-pointer"
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="text-[8px] text-slate-600 text-center shrink-0">
        Grandstream PBX: 16 extension nodes synced on Synology pool
      </div>
    </div>
  );
}

// 5. Stateful Live Console Logger Stream (SysAdmin specific)
const logOptions = [
  "MikroTik: ether1-viettel link UP - 1Gbps full duplex connection",
  "WireGuard VPN: Successful handshake completed for client 'Tam_Laptop' (10.8.0.2)",
  "PFSense Firewall: Blocked port scan from WAN IP 185.14.92.12 on Port 22 (SSH)",
  "Active Directory: Domain user 'NguyenThanhTam' logged in successfully on TAM-DC-01",
  "Synology NAS: Daily incremental backup completed - 18.4 GB written to pool-A",
  "TrueNAS RAID-Z2: SMART drive health check passed for all 6 SAS active disks",
  "Core Switch: VLAN 10 (Staff) and VLAN 20 (Guest) routing boundaries verified OK",
  "Proxmox Hypervisor: VM 'Accounting-DB' resource check - CPU 12%, RAM 42% normal",
  "IP PBX Grandstream: SIP Trunk connection Viettel established - 24 channels online",
  "Access Point Office-2F: DFS Channel radar scan completed - Switch to channel 52"
];

function LiveRequestStreamer() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Generate initial logs
    const initial = Array.from({ length: 6 }).map((_, idx) => {
      const time = new Date(Date.now() - (6 - idx) * 3000).toLocaleTimeString();
      const randMsg = logOptions[Math.floor(Math.random() * logOptions.length)];
      return `[${time}] ${randMsg}`;
    });
    setLogs(initial);

    const interval = setInterval(() => {
      const time = new Date().toLocaleTimeString();
      const randMsg = logOptions[Math.floor(Math.random() * logOptions.length)];
      const nextLog = `[${time}] ${randMsg}`;
      
      setLogs((prev) => {
        const next = [...prev, nextLog];
        if (next.length > 7) next.shift();
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full mt-16 p-6 rounded-3xl bg-slate-950 border border-card-border font-mono text-[10px] text-cyan-400 dark:text-cyan-300 overflow-hidden shadow-2xl relative">
      <div className="absolute top-4 right-6 flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase">LIVE CONNECTIVITY CONSOLE</span>
      </div>
      <div className="flex items-center gap-2 mb-4 border-b border-white/[0.08] pb-3 text-slate-400 font-bold uppercase tracking-wider">
        <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
        <span>HỆ THỐNG GIÁM SÁT KẾT NỐI TỰ ĐỘNG (TAM-IT AUTOMATION STREAM)</span>
      </div>
      <div className="space-y-2 leading-relaxed min-h-[140px] text-slate-400">
        {logs.map((log, index) => {
          let styleClass = "text-slate-400";
          if (log.includes("UP") || log.includes("completed") || log.includes("passed")) styleClass = "text-emerald-400/90";
          else if (log.includes("Active Directory") || log.includes("Proxmox")) styleClass = "text-indigo-400/90";
          else if (log.includes("Blocked") || log.includes("Firewall")) styleClass = "text-rose-400/90";
          
          return (
            <p key={index} className={`${styleClass} truncate transition-all duration-300`}>
              {log}
            </p>
          );
        })}
      </div>
    </div>
  );
}

interface ProjectStep {
  step: string;
  desc: string;
}

interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  glowColor: string;
  accentColor: string;
  gridClass: string;
  stack: string[];
  description: string;
  renderMockup: () => React.JSX.Element;
  steps: ProjectStep[];
  result: string;
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: "zenith",
      title: "Hệ Thống Mạng Văn Phòng VNG",
      tagline: "Cấu hình mạng LAN/WAN chịu tải 300+ thiết bị hoạt động ổn định liên tục.",
      category: "Quản Trị Mạng",
      glowColor: "rgba(139, 92, 246, 0.2)",
      accentColor: "border-violet-500 text-violet-600 dark:text-violet-400 bg-violet-500/10",
      gridClass: "md:col-span-2 h-[380px]",
      stack: ["MikroTik CCR1009", "Switch Cisco Catalyst", "UniFi AP AC Pro", "VLAN Segment"],
      description: "Quy hoạch phân chia lớp mạng VLAN cho các phòng ban (Nhân sự, Kế toán, Khách). Cấu hình gộp băng thông Load Balancing 2 đường truyền nhà mạng Viettel & VNPT, thiết lập QoS ưu tiên băng thông họp trực tuyến và hạn chế nghẽn mạng.",
      renderMockup: () => <ZenithMockup />,
      steps: [
        { step: "Bước 1: Khảo Sát & Đo Tần Số", desc: "Đo cường độ sóng và quét nhiễu kênh Wifi tại văn phòng 2 tầng, xác định các vị trí khuất sóng." },
        { step: "Bước 2: Cấu Hình MikroTik Router", desc: "Thiết lập gộp 2 đường truyền (WAN1 Viettel, WAN2 VNPT) chạy Load Balancing cân bằng tải và Auto-Failover. Phân chia VLAN 10 (Nhân viên), VLAN 20 (Khách) cô lập." },
        { step: "Bước 3: Lắp Đặt Thiết Bị Vật Lý", desc: "Thi công cáp Cat6 AMP chống nhiễu hạt mạng bọc kim, lắp đặt và hiệu chỉnh kênh AP UniFi AC Pro tránh giao thoa sóng." }
      ],
      result: "Hệ thống vận hành thông suốt chịu tải cùng lúc 250+ thiết bị di động và máy tính kết nối đồng thời không nghẽn mạng."
    },
    {
      id: "krypton",
      title: "Hạ Tầng Máy Chủ ảo Hóa Proxmox",
      tagline: "Thiết lập cụm máy chủ ảo hóa nội bộ chạy cơ sở dữ liệu và AD.",
      category: "Hạ Tầng Hệ Thống",
      glowColor: "rgba(6, 182, 212, 0.2)",
      accentColor: "border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-cyan-500/10",
      gridClass: "h-[380px]",
      stack: ["Proxmox VE Cluster", "TrueNAS Core", "Windows Server AD", "Linux VM"],
      description: "Cài đặt ảo hóa hypervisor Proxmox VE quản lý nhiều máy chủ ảo (VMs). Thiết lập Windows Server Active Directory quản lý tập trung tài khoản máy tính nhân viên, chia sẻ thư mục và phân quyền dữ liệu nội bộ.",
      renderMockup: () => <KryptonMockup />,
      steps: [
        { step: "Bước 1: Cài Đặt OS & RAID 10", desc: "Lắp ráp phần cứng Dell R730, thiết lập cụm ổ cứng SAS chạy RAID 10 bảo vệ dữ liệu vật lý. Cài đặt Proxmox VE." },
        { step: "Bước 2: Triển Khai Windows Server DC", desc: "Tạo cụm Domain Controller AD quản lý tài khoản máy tính, cấu hình DHCP và DNS nội bộ văn phòng." },
        { step: "Bước 3: Cấu Hình Chia Sẻ File SMB", desc: "Kết nối SMB share phân quyền chi tiết (phòng ban nào chỉ truy cập folder phòng ban đó, chặn xóa file hệ thống)." }
      ],
      result: "Tối ưu hóa tài nguyên phần cứng, tạo nhanh máy ảo VM trong 5 phút và tự động hóa sao lưu VMs định kỳ sang ổ đĩa NAS Synology."
    },
    {
      id: "hyperion",
      title: "Hệ Thống Tường Lửa & Secure VPN",
      tagline: "Cấu hình tường lửa ngăn chặn xâm nhập và kết nối chi nhánh.",
      category: "Bảo Mật Hệ Thống",
      glowColor: "rgba(245, 158, 11, 0.2)",
      accentColor: "border-amber-500 text-amber-600 dark:text-amber-400 bg-amber-500/10",
      gridClass: "h-[380px]",
      stack: ["PFSense Firewall", "WireGuard Site-to-Site", "Snort IDS/IPS", "Failover WAN"],
      description: "Triển khai phần cứng tường lửa PFSense chặn port, quét lưu lượng độc hại Snort. Cấu hình đường truyền VPN WireGuard Site-to-Site mã hóa kết nối thông suốt giữa văn phòng chính và kho xưởng để dùng chung dữ liệu.",
      renderMockup: () => <HyperionMockup />,
      steps: [
        { step: "Bước 1: Cài Tường Lửa PFSense", desc: "Thiết lập mini PC chạy PFSense, cấu hình chặn ports ngoại vi lạ, cài đặt Snort IDS/IPS chặn quét port WAN IP lạ." },
        { step: "Bước 2: Cấu Hình WireGuard Server", desc: "Cài đặt VPN Wireguard mã hóa tốc độ cao, cấp phát file config .conf bảo mật cho các nhân sự WFH kết nối từ xa." },
        { step: "Bước 3: Định Tuyến Site-to-Site", desc: "Cấu hình kết nối VPN thông suốt từ văn phòng chính đến kho bãi ở tỉnh để kế toán dùng chung file share nội bộ." }
      ],
      result: "Ngăn chặn thành công 100% các cuộc quét ports tấn công mỗi ngày. Tốc độ VPN WFH cực nhanh và ổn định."
    },
    {
      id: "vesper",
      title: "Tích Hợp Tổng Đài IP & CCTV Camera",
      tagline: "Hệ thống tổng đài điện thoại bàn IP Phone và camera an ninh lưu trữ NAS.",
      category: "Tích Hợp Hệ Thống",
      glowColor: "rgba(244, 63, 94, 0.2)",
      accentColor: "border-rose-500 text-rose-600 dark:text-rose-400 bg-rose-500/10",
      gridClass: "md:col-span-2 h-[380px]",
      stack: ["Grandstream IP PBX", "Hikvision IP CCTV", "PoE Network Switch", "Synology NAS Storage"],
      description: "Lắp đặt hệ thống camera giám sát độ nét cao Hikvision kết nối lưu trữ tập trung qua đầu ghi và NAS Synology. Thiết lập tổng đài IP Phone Grandstream, cấu hình lời chào tự động, điều hướng cuộc gọi bàn làm việc nội bộ.",
      renderMockup: () => <VesperMockup />,
      steps: [
        { step: "Bước 1: Lắp Đặt Camera IP PoE", desc: "Lắp đặt 16 camera Hikvision 4MP, đi cáp mạng PoE tập trung về Switch PoE giúp camera hoạt động trực tiếp không nguồn phụ." },
        { step: "Bước 2: Cấu Hình NVR & Sync NAS", desc: "Thiết lập đầu ghi NVR Hikvision ghi hình 24/7, cấu hình sync dữ liệu các kênh camera quan trọng sang NAS Synology dự phòng." },
        { step: "Bước 3: Cấu Hình Tổng Đài IP PBX", desc: "Setup tổng đài Grandstream, cấu hình lời chào IVR, định tuyến máy lẻ phòng ban và cài đặt app VoIP gọi di động." }
      ],
      result: "Camera lưu trữ dữ liệu 30 ngày liên tục, hệ thống điện thoại bàn tự động điều hướng cuộc gọi mượt mà."
    }
  ];

  return (
    <section id="projects" className="relative py-28 overflow-hidden border-t border-card-border">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
              DỰ ÁN TIÊU BIỂU
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground dark:text-white">
              Hệ Thống Đã{" "}
              <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Triển Khai
              </span>
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-base max-w-sm">
            Xem qua các giải pháp thực tế về quản trị máy chủ, hạ tầng mạng văn phòng và bảo mật hệ thống do TAM IT thiết kế và vận hành.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className={`${project.gridClass} cursor-pointer group`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setActiveProject(project)}
            >
              <Card
                glowColor={project.glowColor}
                className="w-full h-full p-6 flex flex-col justify-between border-card-border hover:border-slate-300 dark:hover:border-white/20"
              >
                {/* Visual Canvas/HTML Mockup Container */}
                <div className="w-full h-48 rounded-xl overflow-hidden relative mb-6">
                  {project.renderMockup()}
                </div>

                {/* Details */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${project.accentColor}`}>
                      {project.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {project.stack[0]} // {project.stack[1]}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {project.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-card-border flex items-center justify-between text-[10px] font-mono font-bold text-slate-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    <span>XEM CHI TIẾT HỆ THỐNG</span>
                    <span>&rarr;</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Automated Live Logs Console Streamer */}
        <LiveRequestStreamer />
      </div>

      {/* Glassmorphic Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/75 dark:bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl bg-modal-bg border border-card-border shadow-[0_0_50px_-12px_rgba(6,182,212,0.25)] backdrop-blur-2xl overflow-y-auto p-6 md:p-10 z-10 text-foreground"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/5 dark:bg-white/[0.03] border border-card-border text-slate-500 hover:text-foreground dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-4">
                {/* Visual mockup (Left) */}
                <div className="md:col-span-6 w-full h-56 md:h-80 rounded-2xl overflow-hidden shadow-2xl">
                  {activeProject.renderMockup()}
                </div>

                {/* Description info (Right) */}
                <div className="md:col-span-6 space-y-6">
                  <div>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${activeProject.accentColor}`}>
                      {activeProject.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-foreground dark:text-white mt-3">
                      {activeProject.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeProject.description}
                  </p>

                  {/* Tech stack badges */}
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono block mb-2 uppercase">CÔNG NGHỆ CHÍNH</span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-semibold font-mono text-slate-500 dark:text-slate-400 bg-black/5 dark:bg-white/[0.03] border border-card-border px-2.5 py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Implementation timeline logs */}
              <div className="mt-10 space-y-4 pt-8 border-t border-card-border">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono tracking-widest uppercase">
                  NHẬT KÝ TRIỂN KHAI CHI TIẾT (IMPLEMENTATION DIARY)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {activeProject.steps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-5 rounded-2xl bg-black/5 dark:bg-white/[0.02] border border-card-border flex flex-col justify-between"
                    >
                      <span className="text-[10px] font-bold text-cyan-500 dark:text-cyan-400 font-mono block mb-2">
                        {step.step}
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Final outcome box */}
              <div className="mt-6 p-5 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/15">
                <span className="text-[9px] text-emerald-500 font-mono block mb-1 uppercase tracking-wider font-bold">KẾT QUẢ ĐẠT ĐƯỢC</span>
                <p className="text-xs text-slate-700 dark:text-emerald-300 font-medium leading-relaxed">
                  {activeProject.result}
                </p>
              </div>

              {/* CTAs Footer */}
              <div className="flex gap-4 pt-8 mt-6 border-t border-card-border">
                <Button
                  onClick={() => window.open("https://zalo.me/0336930692", "_blank")}
                  variant="primary"
                  className="py-3 px-6 text-xs flex-1 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Yêu Cầu Giải Pháp Tương Tự <ExternalLink className="w-3.5 h-3.5" />
                </Button>
                <Button
                  onClick={() => window.open("https://zalo.me/0336930692", "_blank")}
                  variant="glass"
                  className="py-3 px-6 text-xs cursor-pointer"
                >
                  Tư Vấn Thiết Kế
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
