import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#1A1C1E] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md bg-stone-900 border border-stone-800 rounded-2xl p-8">
            <div className="w-14 h-14 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mx-auto mb-4 border border-red-500/20">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-bold font-outfit mb-2">Bir şeyler yanlış gitti</h1>
            <p className="text-stone-400 text-sm mb-6 leading-relaxed">
              Uygulama yüklenirken beklenmeyen bir hata oluştu. Lütfen tarayıcı önbelleğinizi temizleyip yeniden deneyin.
            </p>
            {this.state.error && (
              <div className="bg-[#1A1C1E] p-3 rounded-lg text-xs font-mono text-red-300 mb-6 text-left overflow-auto max-h-32 border border-stone-800">
                {this.state.error.toString()}
              </div>
            )}
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = window.location.pathname;
              }}
              className="w-full bg-teal-700 hover:bg-teal-600 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm cursor-pointer"
            >
              Uygulamayı Sıfırla ve Yeniden Başlat
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
