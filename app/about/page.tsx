import type { Metadata } from 'next'
import { Zap, Bot, Cpu, Globe, GitBranch, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Về tôi',
  description: 'Tìm hiểu về iamgvt.com — blog công nghệ AI-powered về lập trình và mã nguồn mở.',
}

const STACK = [
  { name: 'WordPress', role: 'Headless CMS & Admin', color: 'text-blue-600 dark:text-blue-400' },
  { name: 'Next.js 16', role: 'Frontend Framework', color: 'text-zinc-900 dark:text-white' },
  { name: 'Claude AI', role: 'Content Generation', color: 'text-orange-600 dark:text-orange-400' },
  { name: 'Tailwind CSS', role: 'Styling', color: 'text-cyan-600 dark:text-cyan-400' },
  { name: 'TypeScript', role: 'Type Safety', color: 'text-blue-700 dark:text-blue-300' },
  { name: 'Telegram Bot', role: 'Site Management', color: 'text-sky-600 dark:text-sky-400' },
]

const TOPICS = [
  'AI & Machine Learning',
  'Mã nguồn mở',
  'Developer Tools',
  'Backend & API',
  'Frontend Modern',
  'DevOps & Deploy',
  'Review phần mềm',
  'Lập trình thực tế',
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      {/* Hero */}
      <div className="mb-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/20">
          <Zap className="h-10 w-10 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Về iamgvt.com</h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Blog công nghệ — Viết bởi AI, kiểm duyệt bởi con người.
          </p>
        </div>
      </div>

      {/* Intro */}
      <section className="mb-12 space-y-4 text-zinc-700 dark:text-zinc-300">
        <p className="text-lg leading-relaxed">
          <strong className="text-zinc-900 dark:text-white">iamgvt.com</strong> là blog cá nhân về
          công nghệ, lập trình và phần mềm mã nguồn mở — được vận hành bởi một hệ thống
          AI-powered tự động sinh nội dung từ keyword và URL.
        </p>
        <p className="leading-relaxed">
          Mỗi bài viết được Claude AI phác thảo và viết, sau đó được kiểm duyệt thủ công trước
          khi publish. Mục tiêu là tạo ra nội dung chất lượng cao, chuẩn E-E-A-T, thực sự hữu
          ích cho developer và người dùng công nghệ tại Việt Nam.
        </p>
      </section>

      {/* How it works */}
      <section className="mb-12">
        <h2 className="mb-6 text-xl font-bold text-zinc-900 dark:text-white">Cách hoạt động</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: <Bot className="h-6 w-6" />,
              title: 'AI Sinh nội dung',
              desc: 'Claude AI phân tích keyword, nghiên cứu đối thủ và tạo outline → bài viết đầy đủ HTML.',
              color: 'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400',
            },
            {
              icon: <Cpu className="h-6 w-6" />,
              title: 'Tự động hóa',
              desc: 'Telegram Bot quản lý toàn bộ: ra lệnh /viet, /review, /publish qua chat.',
              color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400',
            },
            {
              icon: <Globe className="h-6 w-6" />,
              title: 'Headless Deploy',
              desc: 'WordPress là CMS, Next.js render frontend tốc độ cao với ISR và SSG.',
              color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className={`mb-3 inline-flex rounded-lg p-2 ${item.color}`}>{item.icon}</div>
              <h3 className="mb-1.5 font-semibold text-zinc-900 dark:text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Topics */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-bold text-zinc-900 dark:text-white">Chủ đề</h2>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-sm font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-bold text-zinc-900 dark:text-white">Tech Stack</h2>
        <div className="divide-y divide-zinc-100 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {STACK.map((s) => (
            <div
              key={s.name}
              className="flex items-center justify-between bg-white px-5 py-3.5 dark:bg-zinc-900"
            >
              <span className={`font-semibold ${s.color}`}>{s.name}</span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{s.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20">
        <h2 className="mb-3 text-lg font-bold text-zinc-900 dark:text-white">Liên hệ</h2>
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          Góp ý về bài viết, hợp tác nội dung hoặc đơn giản là muốn nói chuyện về AI và
          lập trình — luôn sẵn sàng.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://github.com/thuemdem"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-shadow hover:shadow dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            <GitBranch className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="mailto:nvthang.hoabinhcorp@gmail.com"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm transition-shadow hover:shadow dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        </div>
      </section>
    </div>
  )
}
