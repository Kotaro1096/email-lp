import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const { email } = await request.json()

        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            return NextResponse.json({ error: '有効なメールアドレスを入力してください' }, { status: 400 })
        }

        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
        const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

        if (!supabaseUrl || !supabaseKey) {
            // Fallback for demo purposes if env vars are not set
            console.warn('Supabase credentials not found. Simulating success.')
            return NextResponse.json({ success: true, message: 'Simulated success (no DB connection)' })
        }

        const supabase = createClient(supabaseUrl, supabaseKey)

        const { error } = await supabase
            .from('subscribers')
            .insert([{ email }])

        if (error) {
            if (error.code === '23505') { // Unique violation
                return NextResponse.json({ error: 'このメールアドレスは既に登録されています' }, { status: 409 })
            }
            throw error
        }

        return NextResponse.json({ success: true })
    } catch (error: any) {
        console.error('Subscription error:', error)
        return NextResponse.json({ error: error.message || '登録中にエラーが発生しました' }, { status: 500 })
    }
}
