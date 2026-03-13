/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  TrendingUp, 
  Briefcase, 
  ArrowRight, 
  MessageSquare, 
  ChevronDown,
  Compass,
  Zap,
  ShieldCheck,
  UserCircle,
  X
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

// Lazy initialization for AI to prevent crash if API key is missing
let aiInstance: any = null;
const getAI = () => {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will not work.");
      return null;
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <section className={`py-32 px-6 md:px-24 border-b border-white/10 ${className}`}>
    {children}
  </section>
);

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = getAI();
      if (!ai) {
        setMessages(prev => [...prev, { role: 'model', text: "Chưa cấu hình API Key. Vui lòng kiểm tra lại." }]);
        return;
      }
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `Bạn là một chuyên gia ITBA Mentor. Hãy tư vấn về việc chọn Nghề thay vì Trend. Câu hỏi: ${userMessage}` }] }
        ],
        config: {
          systemInstruction: "Bạn là chuyên gia ITBA Mentor. Trả lời ngắn gọn, sắc bén, tập trung vào tư duy bền vững."
        }
      });
      setMessages(prev => [...prev, { role: 'model', text: response.text || "Lỗi kết nối." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Lỗi AI." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-ink selection:bg-brand-accent selection:text-black">
      {/* Hero */}
      <header className="min-h-[80vh] flex flex-col justify-center p-6 md:p-24 relative">
        <div className="absolute top-12 left-6 md:left-24 flex gap-8 text-[10px] uppercase tracking-[0.3em] font-black text-white/60">
          <span>01 / Chuyện nghề ITBA</span>
          <span>Dành cho người chuyển ngành</span>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="massive-title">
            Chọn một cái <span className="text-brand-accent italic font-serif lowercase">Nghề</span> <br />
            Thay vì chạy <br />
            theo <span className="text-brand-accent italic font-serif lowercase">Trend</span>
          </h1>
        </motion.div>

        <div className="mt-8 grid md:grid-cols-2 gap-8 items-end">
          <p className="text-lg md:text-xl font-light leading-relaxed text-white/60 max-w-lg">
            ITBA không chỉ là "ngành hot". Đó là công việc giúp bạn tận dụng những trải nghiệm cũ để giải quyết những bài toán thực tế trong thế giới công nghệ.
          </p>
        </div>
      </header>

      {/* Content Sections */}
      <Section className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="text-brand-accent font-mono text-xs font-black tracking-widest">02 / THỰC TẾ</span>
        </div>
        <div className="md:col-span-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tight">Đừng để "Trend" <br/> đánh lừa bạn</h2>
          <div className="grid md:grid-cols-2 gap-8 text-white/50 leading-relaxed text-base">
            <p>
              Nhiều người nhảy vào IT chỉ vì nghe nói lương cao, việc nhàn. Nhưng nếu chỉ chạy theo cái ngọn, bạn sẽ rất nhanh thấy đuối khi công nghệ thay đổi.
            </p>
            <p>
              Chọn ITBA là chọn học cách tư duy, học cách hiểu khách hàng và học cách kết nối mọi người. Đây là những thứ "càng làm càng giỏi" chứ không sợ lỗi thời.
            </p>
          </div>
        </div>
      </Section>

      <Section className="grid md:grid-cols-12 gap-12 bg-white text-black">
        <div className="md:col-span-4">
          <span className="text-black/80 font-mono text-xs font-black tracking-widest">03 / TƯ DUY ĐÚNG</span>
        </div>
        <div className="md:col-span-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 uppercase tracking-tight italic font-serif">Lợi thế của <br/> người "Trái ngành"</h2>
          <div className="space-y-8">
            <div className="flex gap-6 items-start border-b border-black/10 pb-8">
              <div className="text-2xl font-bold font-mono">01</div>
              <div>
                <h3 className="text-xl font-bold mb-2 uppercase">Hiểu đời, hiểu người</h3>
                <p className="text-black/60 max-w-md text-sm">Kinh nghiệm từ ngành cũ (sales, kế toán, giáo viên...) giúp bạn hiểu nỗi đau thực sự của người dùng mà dân kỹ thuật thuần túy đôi khi bỏ lỡ.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start border-b border-black/10 pb-8">
              <div className="text-2xl font-bold font-mono">02</div>
              <div>
                <h3 className="text-xl font-bold mb-2 uppercase">Kỹ năng "mềm" là thật</h3>
                <p className="text-black/60 max-w-md text-sm">Giao tiếp, thuyết phục, giải quyết xung đột... Trong nghề BA, những thứ này quan trọng không kém gì việc biết vẽ biểu đồ.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
          <span className="text-brand-accent font-mono text-xs font-black tracking-widest">04 / PHÂN BIỆT</span>
        </div>
        <div className="md:col-span-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 uppercase tracking-tight">Nghề bền vững <br/> vs. Trend nhất thời</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: "Trend là học thuộc lòng công cụ", n: "Nghề là rèn luyện tư duy đặt câu hỏi" },
              { t: "Trend là đổi việc để tăng lương", n: "Nghề là đào sâu kiến thức nghiệp vụ" },
              { t: "Trend là vẽ biểu đồ cho đẹp", n: "Nghề là tối ưu quy trình cho đúng" },
              { t: "Trend là dùng thuật ngữ cao siêu", n: "Nghề là nói sao cho ai cũng hiểu" },
              { t: "Trend là sợ AI thay thế", n: "Nghề là dùng AI để làm việc nhanh hơn" },
              { t: "Trend là nhìn vào màn hình", n: "Nghề là nhìn vào nỗi đau khách hàng" }
            ].map((item, i) => (
              <div key={i} className="p-6 border border-white/10 flex flex-col gap-3 group hover:bg-zinc-900 transition-colors cursor-default">
                <div className="text-[10px] uppercase tracking-widest text-white/50 line-through decoration-red-500/50 mb-1">{item.t}</div>
                <div className="uppercase font-bold tracking-tight text-brand-accent flex justify-between items-center">
                  <span>{item.n}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <footer className="p-12 md:p-24 flex flex-col md:flex-row justify-between items-start gap-12 opacity-40">
        <div className="text-[10px] uppercase tracking-[0.5em] font-bold">
          ITBA Career Path / 2026
        </div>
        <div className="max-w-xs text-xs leading-relaxed">
          Đừng để những con số hào nhoáng làm mờ mắt. Hãy xây dựng sự nghiệp từ gốc rễ bền vững.
        </div>
      </footer>

      {/* Subtle AI Chat Trigger - Not a prominent button */}
      <div className="fixed bottom-12 right-12 z-50">
        {!chatOpen ? (
          <motion.div 
            whileHover={{ scale: 1.1 }}
            onClick={() => setChatOpen(true)}
            className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-brand-accent hover:text-black transition-all"
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-chat w-[90vw] md:w-[450px] h-[600px] flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-brand-accent">Mentor AI / Online</span>
              <X className="w-4 h-4 cursor-pointer opacity-40 hover:opacity-100" onClick={() => setChatOpen(false)} />
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 && (
                <div className="h-full flex items-center justify-center text-center p-12 opacity-20">
                  <p className="text-sm italic">Hỏi bất cứ điều gì về lộ trình ITBA...</p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-brand-accent text-black font-bold' 
                      : 'bg-white/5 text-white/80'
                  }`}>
                    <div className="prose prose-sm prose-invert max-w-none">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {loading && <div className="text-xs text-brand-accent animate-pulse font-mono">AI IS THINKING...</div>}
              <div ref={chatEndRef} />
            </div>

            <div className="p-6 bg-black">
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your question..."
                  className="flex-1 bg-transparent border-b border-white/20 py-2 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={loading || !input.trim()}
                  className="text-brand-accent disabled:opacity-20"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
