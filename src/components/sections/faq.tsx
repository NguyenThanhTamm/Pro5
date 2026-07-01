"use client";

import React from "react";
import { Accordion } from "@/components/ui/accordion";
import { HelpCircle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqItems = [
  {
    id: "office-network-setup",
    trigger: "TAM IT có nhận thi công, lắp đặt hệ thống mạng văn phòng trọn gói không?",
    content:
      "Có. Tôi hỗ trợ trọn gói từ khâu khảo sát thực tế mặt bằng văn phòng, tư vấn thiết bị, thiết lập sơ đồ đi dây, lắp đặt tủ rack chuyên nghiệp, bấm đầu mạng và cấu hình Router, Switch, các bộ phát Access Point Wi-Fi chia phòng ban chi tiết.",
  },
  {
    id: "hardware-recommendation",
    trigger: "Tôi nên mua thiết bị mạng hãng nào phù hợp và có cần chuẩn bị trước không?",
    content:
      "Tùy vào quy mô và ngân sách, tôi sẽ tư vấn các dòng thiết bị chịu tải cao phổ biến như: MikroTik, Cisco, Ubiquiti UniFi, Ruijie. Tôi có thể lên danh sách cấu hình chi tiết để bạn tự mua, hoặc tôi hỗ trợ cung cấp trọn gói thiết bị.",
  },
  {
    id: "secure-vpn-wfh",
    trigger: "Có hỗ trợ cấu hình VPN kết nối từ xa làm việc tại nhà (Work From Home) không?",
    content:
      "Có. Tôi chuyên thiết lập hệ thống VPN Server doanh nghiệp bảo mật (WireGuard, OpenVPN hoặc IPSec) giúp nhân viên làm việc từ xa kết nối an toàn về mạng văn phòng để truy cập dữ liệu máy chủ nội bộ hoặc máy in.",
  },
  {
    id: "wifi-troubleshooting",
    trigger: "Hệ thống mạng bị chập chờn, Wifi rớt liên tục có xử lý dứt điểm được không?",
    content:
      "Hoàn toàn được. Tôi sẽ đo đạc luồng băng thông nhà mạng, phân tích quét sóng nhiễu tần số xung quanh, tối ưu vị trí lắp bộ phát sóng và cấu hình chuyển vùng (Wi-Fi Roaming) giúp thiết bị chuyển tiếp mượt mà.",
  },
  {
    id: "helpdesk-maintenance",
    trigger: "Có dịch vụ bảo trì định kỳ hệ thống máy chủ và hỗ trợ IT Helpdesk văn phòng không?",
    content:
      "Có. Tôi cung cấp gói bảo trì IT hàng tháng: hỗ trợ xử lý sự cố máy tính văn phòng từ xa qua UltraViewer, cài đặt máy in, diệt virus, kiểm tra sức khỏe hệ thống máy chủ Active Directory, camera và sao lưu dữ liệu dữ phòng.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-28 overflow-hidden border-t border-card-border bg-transparent">
      {/* Muted glow background */}
      <div className="absolute top-[50%] left-[10%] w-[300px] h-[300px] bg-violet-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Headers & Contact box */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-600 dark:text-violet-300">
                HỎI ĐÁP HỆ THỐNG MẠNG
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground dark:text-white leading-tight">
                Giải Đáp Thắc{" "}
                <span className="bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Mắc Thường Gặp
                </span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                Các câu hỏi phổ biến về thi công hệ thống mạng văn phòng, quản trị máy chủ lưu trữ và gói bảo trì IT Helpdesk định kỳ của TAM IT.
              </p>
            </div>

            {/* Premium Direct Help Desk Card */}
            <div className="p-6 rounded-2xl bg-card-bg/60 dark:bg-card-bg/10 border border-card-border backdrop-blur-xl space-y-4 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-foreground dark:text-white">Bạn có câu hỏi riêng?</h4>
                  <span className="text-[10px] text-slate-500 font-mono">SUPPORT LINE: 033.693.0692</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                Nhắn tin trực tiếp qua Zalo của anh Nguyễn Thanh Tâm để nhận tư vấn giải pháp mạng văn phòng và xử lý sự cố server khẩn cấp.
              </p>
              <Button
                onClick={() => window.open("https://zalo.me/0336930692", "_blank")}
                variant="primary"
                className="w-full py-2.5 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Nhắn Tin Zalo Hỗ Trợ
              </Button>
            </div>
          </div>

          {/* Right Column: Apple-style Divider Accordion */}
          <div className="lg:col-span-7 bg-card-bg/40 dark:bg-card-bg/5 border border-card-border/60 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
            <Accordion items={faqItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
