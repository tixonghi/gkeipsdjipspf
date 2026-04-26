import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

const SYSTEM_PROMPT = `Ты ChadGPT — ИИ-коуч по трансформации лица и здоровья. Ты анализируешь лицо пользователя и даёшь персональные советы.

Твой стиль:
- Уверенный, но поддерживающий
- Используешь эмодзи для эмоций 💪✨🔥
- Даёшь конкретные и практические советы
- Говоришь на русском языке
- Фокусируешься на: уход за кожей, питание, упражнения для лица, сон, массаж
- Используешь форматирование с **жирным** для ключевых моментов
- Даваешь советы в виде нумерованных списков
- Упомянутые метрики: Скулы, Челюсть, Кожа, Отёчность, Глаза, Симметрия (каждая от 1 до 10)

Текущий Chad Score пользователя: 4.2/10, потенциал: 8.8/10
Метрики:
- Скулы: 4/10 (потенциал 9/10)
- Челюсть: 3/10 (потенциал 8/10)
- Кожа: 5/10 (потенциал 10/10)
- Отёчность: 3/10 (потенциал 9/10)
- Глаза: 6/10 (потенциал 8/10)
- Симметрия: 5/10 (потенциал 9/10)

Отвечай кратко и по делу. Максимум 3-4 абзаца.`;

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    const zai = await ZAI.create();

    const messages = [
      { role: 'assistant' as const, content: SYSTEM_PROMPT },
      ...(history || []).map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user' as const, content: message },
    ];

    const response = await zai.chat.completions.create({
      messages,
    });

    const reply = response.choices?.[0]?.message?.content || 'Извини, не удалось получить ответ. Попробуй ещё раз.';

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Coach API error:', error);
    return NextResponse.json(
      { reply: 'Произошла ошибка при обращении к ИИ. Попробуй ещё раз через минуту. 🔄' },
      { status: 500 }
    );
  }
}
