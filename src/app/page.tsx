import EmailForm from "@/components/EmailForm";
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/bg-sunrise.png"
          alt="Background"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/40 to-[#0a0a12]/70"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="w-full max-w-2xl text-center space-y-8 z-10">
        <div className="space-y-4">
          <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200 ring-1 ring-inset ring-indigo-500/20 mb-4 backdrop-blur-sm">
            Coming Soon
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white font-display drop-shadow-lg">
            Fujinコンテンツ<br className="sm:hidden" />先行案内リスト
          </h1>
          <p className="text-lg text-gray-300 max-w-xl mx-auto leading-relaxed drop-shadow-md">
            質の高い情報を、いち早くお届けします。<br />
            登録して限定情報を受け取りましょう。
          </p>
        </div>

        <div className="py-8">
          <EmailForm />
        </div>

        <div className="pt-8 border-t border-white/10">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}
