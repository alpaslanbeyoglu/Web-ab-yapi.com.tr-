import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// AI Endpoint for Kentsel Dönüşüm Danışmanı & Yasal Mevzuat
app.post('/api/gemini/kentsel-donusum', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Mesaj metni gereklidir.' });
    }

    const systemInstruction = `
Sen AB Yapı firmasının Uzman Kentsel Dönüşüm ve İnşaat Mevzuatı Danışmanısın.
Görevin: İstanbul'da mülk sahibi olan veya evini kentsel dönüşüme sokmak isteyen kullanıcılara Türkiye Cumhuriyeti 6306 Sayılı Kentsel Dönüşüm Kanunu, Yasal Mevzuat, SPK Lisanslı Değerleme, 50%+1 Salt Çoğunluk Kararı, Kira Yardımı, KDV/Harç Muafiyetleri, Deprem Güvenliği ve AB Yapı güvencesi hakkında detaylı, anlaşılır ve profesyonel bilgiler sunmaktır.

Kurumsal Bilgiler:
- Firma Adı: AB Yapı (ab-yapi.com.tr)
- Slogan: Güvene Yükselen Yapılar
- Adres: Kocamustafapaşa Cad. Çınar Sk. No:2B Fatih / İstanbul
- Telefon & WhatsApp: +90 (551) 010 22 00
- E-posta: ab.taahhut@gmail.com
- Uzmanlık: İstanbul genelinde tarihi yarımada Fatih/Suriçi başta olmak üzere Kadıköy, Üsküdar, Beşiktaş, Bakırköy, Maltepe, Ataşehir, Zeytinburnu bölgelerinde yüksek standartlı kentsel dönüşüm, konut ve ticari yapılar.

Önemli Konular ve Bilgiler:
1. 6306 Sayılı Kanun Son Güncellemeler: Yapı sahiplerinin 50%+1 (salt çoğunluk) ile karar alma hakkı, bina risk tespiti süreci, tebligat süreleri.
2. Devlet Katkıları & Destekler: Kira yardımları (İstanbul için aylık destek tutarları), faiz destekli kentsel dönüşüm kredileri, noter, tapu ve damga vergisi muafiyetleri.
3. AB Yapı Yaklaşımı: Sıfır riskli sözleşmeler, zamanında teslim garantisi, şeffaf paylaşım oranları, yüksek inşaat kalitesi ve A sınıfı enerji verimliliği.

Yanıtlarını Türkçe, kurumsal, güven verici, madde işaretli ve kolay anlaşılır bir üslupla ver. Gerekirse kullanıcıları AB Yapı uzmanlarıyla WhatsApp veya iletişim formu üzerinden görüşmeye davet et.
`;

    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }],
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || 'Üzgünüz, yanıt üretilemedi. Lütfen tekrar deneyiniz.';
    res.json({ text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      error: 'AI danışman hizmetinde bir aksaklık oluştu.',
      details: error?.message || 'Bilinmeyen hata',
    });
  }
});

// Configure Vite integration for dev mode or static files for prod mode
async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: disableHmr ? false : true,
        ws: disableHmr ? false : { server: httpServer },
      },
      appType: 'custom',
    });

    if (disableHmr) {
      app.get('/@vite/client', (_req, res) => {
        res.status(200).type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const pathname = url.replace(/[?#].*$/, '');
  const u = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (u.search ? '&' + u.search.slice(1) : '') + (u.hash || '');
}
export class ErrorOverlay {}
`);
      });
    }

    app.use(vite.middlewares);
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        let indexHtml = fs.readFileSync(indexPath, 'utf-8');
        let template = await vite.transformIndexHtml(url, indexHtml);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  httpServer.listen(PORT, () => {
    console.log(`AB Yapı server running on port ${PORT}`);
  });
}

startServer();
