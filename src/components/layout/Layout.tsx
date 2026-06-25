import Header from './Header';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-6">
        {children}
      </main>
      <footer className="text-center py-4 text-gray-400 text-xs">
        命名性失语康复训练工具 — 请在专业言语治疗师指导下使用
      </footer>
    </div>
  );
}
