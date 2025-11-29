'use client'

import { useState } from 'react'
import { ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs))
}

export default function EmailForm() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email) return

        setStatus('loading')
        setErrorMessage('')

        try {
            const res = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            })

            const data = await res.json()

            if (!res.ok) {
                throw new Error(data.error || 'Something went wrong')
            }

            setStatus('success')
            setEmail('')
        } catch (error: any) {
            setStatus('error')
            setErrorMessage(error.message)
        }
    }

    if (status === 'success') {
        return (
            <div className="flex flex-col items-center justify-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="rounded-full bg-green-500/20 p-3 text-green-400 ring-1 ring-green-500/30">
                    <Check className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-medium text-white">登録ありがとうございます</h3>
                <p className="text-center text-gray-400 max-w-xs">
                    最新情報をお届けします。メールボックスをご確認ください。
                </p>
                <button
                    onClick={() => setStatus('idle')}
                    className="text-sm text-gray-500 hover:text-gray-300 underline mt-4 transition-colors"
                >
                    戻る
                </button>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-[#0a0a12] rounded-lg p-1 shadow-2xl ring-1 ring-white/10">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="メールアドレスを入力"
                        className="flex-1 border-0 bg-transparent py-3 pl-4 text-white placeholder:text-gray-500 focus:ring-0 sm:text-sm sm:leading-6 outline-none"
                        required
                        disabled={status === 'loading'}
                    />
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className={cn(
                            "flex items-center justify-center rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                            status === 'loading' && "px-6"
                        )}
                    >
                        {status === 'loading' ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <>
                                登録 <ArrowRight className="ml-2 h-4 w-4" />
                            </>
                        )}
                    </button>
                </div>
            </div>

            {status === 'error' && (
                <div className="flex items-center justify-center text-red-400 text-sm animate-in fade-in slide-in-from-top-2 bg-red-900/10 py-2 rounded-md border border-red-900/20">
                    <AlertCircle className="h-4 w-4 mr-1.5" />
                    {errorMessage}
                </div>
            )}

            <p className="text-center text-xs text-gray-500 mt-4">
                スパムは送りません。いつでも解除可能です。
            </p>
        </form>
    )
}
