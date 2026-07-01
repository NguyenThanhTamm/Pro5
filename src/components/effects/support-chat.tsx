"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Message {
  sender: "user" | "bot";
  text: string;
  options?: { label: string; action: string }[];
}

export function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message
  useEffect(() => {
    setMessages([
      {
        sender: "bot",
        text: "Xin chào! Tôi là Trợ lý ảo của anh Nguyễn Thanh Tâm (TAM IT). Tôi có thể giúp gì cho hệ thống mạng hoặc máy chủ của bạn hôm nay?",
        options: [
          { label: "Thi công mạng LAN/WAN", action: "network_setup" },
          { label: "Sập server / Mất mạng khẩn cấp", action: "server_error" },
          { label: "Bảo trì IT Helpdesk văn phòng", action: "helpdesk_support" },
          { label: "Ảo hóa server & Backup NAS", action: "systems_setup" },
        ],
      },
    ]);
  }, []);

  // Scroll to bottom when messages list updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleOptionClick = (option: { label: string; action: string }) => {
    // Append user message
    const userMsg: Message = { sender: "user", text: option.label };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // If option is zalo, call, or schedule, open Zalo direct link
    if (option.action === "zalo" || option.action === "call" || option.action === "schedule") {
      setTimeout(() => {
        window.open("https://zalo.me/0336930692", "_blank");
      }, 500);
    }

    // Simulate bot response
    setTimeout(() => {
      let botResponse: Message = { sender: "bot", text: "" };

      switch (option.action) {
        case "network_setup":
          botResponse = {
            sender: "bot",
            text: "Tôi chuyên đi dây cáp mạng thẩm mỹ, cấu hình Router MikroTik gộp WAN cân bằng tải, chia VLAN Switch Cisco, lắp bộ phát Wifi Mesh UniFi/Ruijie chịu tải lớn. Quy mô văn phòng của bạn cần hỗ trợ là bao nhiêu thiết bị?",
            options: [
              { label: "Dưới 20 thiết bị", action: "net_small" },
              { label: "Từ 20 - 100 thiết bị", action: "net_medium" },
              { label: "Trên 100 thiết bị", action: "net_large" },
            ],
          };
          break;
        case "server_error":
          botResponse = {
            sender: "bot",
            text: "CẢNH BÁO SỰ CỐ KHẨN CẤP! Hệ thống server Active Directory bị treo, lỗi DNS không truy cập được file share, hay toàn bộ văn phòng bị mất mạng? Bạn vui lòng liên hệ trực tiếp hotline hoặc Zalo để anh Tâm SSH cứu hộ khẩn cấp dưới 15 phút.",
            options: [
              { label: "Gọi / Zalo khẩn cấp: 033.693.0692", action: "call" },
              { label: "Nhắn Zalo: 033.693.0692", action: "zalo" },
              { label: "Quay lại danh mục đầu", action: "back_to_start" },
            ],
          };
          break;
        case "helpdesk_support":
          botResponse = {
            sender: "bot",
            text: "Gói bảo trì Helpdesk giúp doanh nghiệp sửa nhanh lỗi máy tính nhân viên, cài máy in mạng, diệt virus, tối ưu hệ thống định kỳ. Văn phòng của bạn cần ký hợp đồng hỗ trợ cho bao nhiêu máy tính?",
            options: [
              { label: "Văn phòng dưới 15 máy tính", action: "help_small" },
              { label: "Văn phòng trên 15 máy tính", action: "help_large" },
              { label: "Quay lại danh mục đầu", action: "back_to_start" },
            ],
          };
          break;
        case "systems_setup":
          botResponse = {
            sender: "bot",
            text: "Tôi hỗ trợ ảo hóa máy chủ Proxmox, VMware ESXi giúp chạy nhiều HĐH độc lập, setup lưu trữ dữ liệu tập trung qua NAS Synology/TrueNAS, cấu hình backup 3-2-1 an toàn. Bạn cần triển khai server vật lý mới hay backup dữ liệu?",
            options: [
              { label: "Cài đặt ảo hóa Server mới", action: "sys_new" },
              { label: "Cấu hình Backup NAS dữ liệu", action: "sys_backup" },
              { label: "Quay lại danh mục đầu", action: "back_to_start" },
            ],
          };
          break;
        case "net_small":
        case "net_medium":
        case "net_large":
        case "help_small":
        case "help_large":
        case "sys_new":
        case "sys_backup":
          botResponse = {
            sender: "bot",
            text: "Đã ghi nhận thông tin hệ thống của bạn. Tôi sẽ chuyển trực tiếp cho anh Tâm thiết kế sơ đồ hạ tầng. Bạn có muốn kết nối Zalo trao đổi nhanh hơn không?",
            options: [
              { label: "Nhắn Zalo: 033.693.0692", action: "zalo" },
              { label: "Quay lại danh mục đầu", action: "back_to_start" },
            ],
          };
          break;
        case "zalo":
        case "call":
        case "schedule":
          botResponse = {
            sender: "bot",
            text: "Đang chuyển hướng kết nối Zalo trực tiếp với anh Nguyễn Thanh Tâm (Zalo: 033.693.0692, Email: ngthanhtam.it@gmail.com). Cảm ơn bạn!",
            options: [{ label: "Quay lại danh mục đầu", action: "back_to_start" }],
          };
          break;
        case "back_to_start":
          botResponse = {
            sender: "bot",
            text: "Tôi có thể giúp gì thêm cho hệ thống mạng và server của bạn?",
            options: [
              { label: "Thi công mạng LAN/WAN", action: "network_setup" },
              { label: "Sập server / Mất mạng khẩn cấp", action: "server_error" },
              { label: "Bảo trì IT Helpdesk văn phòng", action: "helpdesk_support" },
              { label: "Ảo hóa server & Backup NAS", action: "systems_setup" },
            ],
          };
          break;
        default:
          botResponse = {
            sender: "bot",
            text: "Xin lỗi, tôi chưa hiểu yêu cầu của bạn. Vui lòng chọn một trong các lựa chọn hỗ trợ bên dưới:",
            options: [
              { label: "Quay lại danh mục đầu", action: "back_to_start" },
            ],
          };
          break;
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = { sender: "user", text: inputValue };
    setMessages((prev) => [...prev, userMsg]);
    const input = inputValue;
    setInputValue("");
    setIsTyping(true);

    // Dynamic NLP simulation for networking
    setTimeout(() => {
      setIsTyping(false);
      const textLower = input.toLowerCase();
      let reply: Message = { sender: "bot", text: "" };

      if (textLower.includes("mạng") || textLower.includes("wifi") || textLower.includes("lan") || textLower.includes("cáp")) {
        reply = {
          sender: "bot",
          text: "Tôi chuyên cấu hình Router MikroTik, Switch Cisco và Wifi UniFi. Bạn cần đi dây mạng văn phòng mới hay sửa lỗi Wifi chập chờn?",
          options: [
            { label: "Thi công mạng LAN/WAN", action: "network_setup" },
            { label: "Quay lại danh mục đầu", action: "back_to_start" }
          ]
        };
      } else if (textLower.includes("server") || textLower.includes("lỗi") || textLower.includes("sập") || textLower.includes("mất kết nối")) {
        reply = {
          sender: "bot",
          text: "Để xử lý khẩn cấp sự cố sập server hoặc đứt mạng, vui lòng gọi điện hotline hoặc chat Zalo để anh Tâm vào SSH cấu hình cứu hộ ngay lập tức.",
          options: [
            { label: "Sập server / Mất mạng khẩn cấp", action: "server_error" },
            { label: "Quay lại danh mục đầu", action: "back_to_start" }
          ]
        };
      } else {
        reply = {
          sender: "bot",
          text: `Cảm ơn bạn đã nhắn: "${input}". Để trao đổi trực tiếp với anh Nguyễn Thanh Tâm về hạ tầng IT của bạn, vui lòng liên hệ qua Zalo hoặc Hotline nhé.`,
          options: [
            { label: "Quay lại danh mục đầu", action: "back_to_start" },
            { label: "Nhắn Zalo: 033.693.0692", action: "zalo" }
          ]
        };
      }

      setMessages((prev) => [...prev, reply]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Chat Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-500 to-cyan-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.8)] transition-all duration-300 hover:scale-105 cursor-pointer relative group border border-white/20"
          aria-label="Hỗ trợ kỹ thuật"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 border-2 border-indigo-500 rounded-full animate-ping" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Glassmorphic Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[480px] rounded-3xl bg-modal-bg border border-card-border shadow-[0_0_50px_rgba(99,102,241,0.25)] backdrop-blur-2xl overflow-hidden flex flex-col z-50"
          >
            {/* Header */}
            <div className="p-5 border-b border-card-border bg-black/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center text-white border border-white/10 shadow-[0_0_8px_rgba(99,102,241,0.3)]">
                  <Bot className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground">TAM IT // Trợ Lý Ảo</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase">ONLINE // HỖ TRỢ 24/7</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-black/5 dark:bg-white/[0.03] border border-card-border text-slate-400 hover:text-foreground cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 min-h-0 scroll-smooth">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-violet-600 text-white rounded-br-none shadow-[0_0_12px_rgba(139,92,246,0.3)]"
                        : "bg-black/5 dark:bg-white/[0.03] border border-card-border text-foreground rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Rendering options/buttons if any */}
                  {msg.sender === "bot" && msg.options && (
                    <div className="flex flex-col gap-2 mt-3 w-full max-w-[85%]">
                      {msg.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => handleOptionClick(opt)}
                          className="w-full py-2 px-4 rounded-xl bg-white/[0.04] hover:bg-violet-500/10 border border-card-border hover:border-violet-500/30 text-left text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-300 transition-all cursor-pointer flex items-center justify-between group"
                        >
                          {opt.label}
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing loader */}
              {isTyping && (
                <div className="flex items-center gap-1.5 bg-black/5 dark:bg-white/[0.03] border border-card-border rounded-2xl px-4 py-3.5 w-16 rounded-bl-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form Footer */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 border-t border-card-border bg-black/5 shrink-0 flex gap-2 items-center"
            >
              <Input
                type="text"
                placeholder="Nhập tin nhắn..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="bg-background text-xs py-2 px-4 border border-card-border"
              />
              <button
                type="submit"
                className="p-2.5 rounded-full bg-violet-600 hover:bg-violet-500 text-white flex items-center justify-center shadow-md cursor-pointer active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
