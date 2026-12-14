import React, { useState } from 'react';
import { Bot, Send, X, Loader2, MessageSquare, AlertCircle } from 'lucide-react';

interface AIConsultantModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AIConsultantModal: React.FC<AIConsultantModalProps> = ({
  isOpen,
  onClose,
  whatsappNumber,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Merhaba! Ben AB Yapı Kentsel Dönüşüm ve 6306 Sayılı Kanun Danışmanıyım. İstanbul\'daki mülkünüz, bina risk tespiti, %50+1 çoğunluk kararı, resmi destekler veya projelerimiz hakkında merak ettiğiniz her şeyi sorabilirsiniz.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickQuestions = [
    '6306 Sayılı Kanun\'a göre %50+1 kararı nasıl alınır?',
    'İstanbul\'da kentsel dönüşüm kira ve tahliye desteği şartları nelerdir?',
    'Binamızın riskli yapı tespiti için ilk adım ne olmalı?',
    'Kat karşılığı dönüşümde KDV muafiyeti var mı?',
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: query };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/kentsel-donusum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: newMessages.slice(0, -1),
        }),
      });

      const data = await res.json();
      if (res.ok && data.text) {
        setMessages([...newMessages, { role: 'assistant', content: data.text }]);
      } else {
        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            content:
              'Üzgünüm, bir bağlantı sorunu oluştu. Lütfen sorunuzu tekrar yazınız veya doğrudan WhatsApp hattımızdan teknik ekibimize ulaşınız.',
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content:
            'Danışman sunucusuna şu an erişilemedi. Lütfen bağlantınızı kontrol ediniz veya WhatsApp hattımızı kullanınız.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formattedWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111315]/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl border border-stone-200 w-full max-w-2xl h-[85vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="p-4 md:p-5 bg-[#111315] text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg font-outfit text-white">
                AB Yapı Kentsel Dönüşüm Danışmanı
              </h3>
              <p className="text-xs text-stone-400">
                6306 Sayılı Kanun, Hak Sahipliği ve Teknik Süreç Rehberi
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Questions Bar */}
        <div className="p-3 bg-[#FAF9F6] border-b border-stone-200 flex gap-2 overflow-x-auto">
          <span className="text-xs font-semibold text-stone-500 whitespace-nowrap self-center">
            Sık Sorulanlar:
          </span>
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={loading}
              className="text-xs bg-white hover:bg-teal-50 text-stone-700 hover:text-teal-800 px-3 py-1.5 rounded-lg border border-stone-200 whitespace-nowrap transition-colors font-medium cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4 bg-[#FAF9F6]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-teal-800 text-white flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-outfit">
                  AB
                </div>
              )}
              <div
                className={`max-w-[82%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#111315] text-white rounded-br-sm'
                    : 'bg-white text-stone-800 border border-stone-200 rounded-bl-sm'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.content}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 items-center text-xs text-stone-500">
              <div className="w-8 h-8 rounded-lg bg-teal-800 text-white flex items-center justify-center font-bold text-xs font-outfit">
                AB
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
                <span>6306 mevzuatı inceleniyor ve yanıt hazırlanıyor...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar & Footer */}
        <div className="p-3 md:p-4 bg-white border-t border-stone-200 space-y-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Kentsel dönüşüm, mevzuat veya binanız hakkında soru sorun..."
              className="flex-1 bg-[#FAF9F6] border border-stone-300 rounded-xl px-4 py-3 text-xs md:text-sm text-[#111315] focus:outline-none focus:border-teal-800 focus:bg-white transition-colors"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-teal-800 hover:bg-teal-900 disabled:opacity-50 text-white px-5 py-3 rounded-xl font-semibold text-xs md:text-sm flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Gönder</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap justify-between items-center gap-2 text-[11px] text-stone-500 pt-0.5">
            <span className="flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              Resmi karar öncesi teknik ekibimizle yerinde inceleme önerilir.
            </span>
            <a
              href={`https://wa.me/${formattedWhatsapp}?text=Merhaba%2C%20AB%20Yap%C4%B1%20uzman%C4%B1yla%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum.`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-800 font-semibold hover:underline flex items-center gap-1"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Uzmanına Bağlan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
