import { MetricData, ChatMessage, AchievementBadge, ChecklistItem, WeeklyProgress, FaceData } from './store';

export const mockMetrics: MetricData[] = [
  {
    id: 'bone',
    name: 'Bone Definition',
    nameRu: 'Скулы',
    current: 4,
    potential: 9,
    color: 'amber',
    description: 'Выраженность скулловых костей и структура лица. Можно улучшить через снижение процента жира и массаж.',
    trend: [2, 2.5, 3, 3.2, 3.5, 3.8, 3.9, 4],
  },
  {
    id: 'jawline',
    name: 'Jawline Sharpness',
    nameRu: 'Челюсть',
    current: 3,
    potential: 8,
    color: 'orange',
    description: 'Чёткость линии челюсти. Влияет на общую мужественность и структуру нижней трети лица.',
    trend: [1.5, 1.8, 2, 2.3, 2.5, 2.7, 2.9, 3],
  },
  {
    id: 'skin',
    name: 'Skin Clarity',
    nameRu: 'Кожа',
    current: 5,
    potential: 10,
    color: 'green',
    description: 'Чистота и качество кожи. Включает текстуру, тон, отсутствие высыпаний и увлажнённость.',
    trend: [3, 3.5, 3.8, 4, 4.3, 4.5, 4.8, 5],
  },
  {
    id: 'leanness',
    name: 'Facial Leanness',
    nameRu: 'Отёчность',
    current: 3,
    potential: 9,
    color: 'red',
    description: 'Степень отёчности лица. Меньше отёков = более чёткие черты. Зависит от питания и сна.',
    trend: [1.5, 1.8, 2, 2.3, 2.5, 2.7, 2.8, 3],
  },
  {
    id: 'eyes',
    name: 'Eye Area',
    nameRu: 'Глаза',
    current: 6,
    potential: 8,
    color: 'sky',
    description: 'Состояние зоны вокруг глаз: тёмные круги, мешки, открытость взгляда.',
    trend: [4.5, 4.8, 5, 5.2, 5.5, 5.7, 5.8, 6],
  },
  {
    id: 'symmetry',
    name: 'Symmetry',
    nameRu: 'Симметрия',
    current: 5,
    potential: 9,
    color: 'purple',
    description: 'Симметричность лица. Идеальная симметрия невозможна, но можно значительно улучшить.',
    trend: [3.5, 3.8, 4, 4.3, 4.5, 4.7, 4.8, 5],
  },
];

export const mockFaceData: FaceData = {
  landmarks: [
    // Face outline
    { x: 50, y: 10 }, { x: 35, y: 15 }, { x: 25, y: 25 },
    { x: 20, y: 38 }, { x: 22, y: 52 }, { x: 28, y: 65 },
    { x: 35, y: 78 }, { x: 45, y: 88 }, { x: 55, y: 88 },
    { x: 65, y: 78 }, { x: 72, y: 65 }, { x: 78, y: 52 },
    { x: 80, y: 38 }, { x: 75, y: 25 }, { x: 65, y: 15 },
    // Eyes
    { x: 38, y: 35 }, { x: 42, y: 34 }, { x: 46, y: 35 }, { x: 42, y: 37 },
    { x: 54, y: 35 }, { x: 58, y: 34 }, { x: 62, y: 35 }, { x: 58, y: 37 },
    // Nose
    { x: 50, y: 45 }, { x: 46, y: 50 }, { x: 54, y: 50 }, { x: 50, y: 55 },
    // Mouth
    { x: 42, y: 65 }, { x: 46, y: 63 }, { x: 50, y: 64 }, { x: 54, y: 63 }, { x: 58, y: 65 },
    { x: 42, y: 68 }, { x: 46, y: 70 }, { x: 50, y: 71 }, { x: 54, y: 70 }, { x: 58, y: 68 },
    // Eyebrows
    { x: 34, y: 30 }, { x: 38, y: 28 }, { x: 42, y: 27 }, { x: 46, y: 28 },
    { x: 54, y: 28 }, { x: 58, y: 27 }, { x: 62, y: 28 }, { x: 66, y: 30 },
    // Jaw points
    { x: 30, y: 70 }, { x: 38, y: 80 }, { x: 50, y: 85 }, { x: 62, y: 80 }, { x: 70, y: 70 },
  ],
  symmetry: 72,
  goldenRatio: 68,
  thirds: [33, 35, 32],
  fifths: [20, 20, 20, 20, 20],
};

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Привет! Я ChadGPT — твой ИИ-коуч по трансформации лица. Я проанализировал твоё фото и готов помочь тебе на пути к лучшей версии себя. 🏆',
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: '2',
    role: 'assistant',
    content: 'Твой текущий Chad Score: **4.2/10**. Твой потенциал — **8.8/10**. Это значит, что с правильным подходом ты можешь улучшить результат более чем в 2 раза!\n\n🔑 **Главные зоны для работы:**\n1. Отёчность лица (3/10) — самый быстрый выигрыш\n2. Линия челюсти (3/10) — требует дисциплины\n3. Скулы (4/10) — можно улучшить за 30 дней',
    timestamp: new Date(Date.now() - 3500000),
  },
  {
    id: '3',
    role: 'user',
    content: 'С чего начать?',
    timestamp: new Date(Date.now() - 3400000),
  },
  {
    id: '4',
    role: 'assistant',
    content: 'Отличный вопрос! Вот твой план на первую неделю:\n\n💧 **Утро:** Контрастный душ для лица (30 сек холодная, 30 сек тёплая)\n🥗 **Питание:** Убрати сахар и снизь натрий до 1500мг/день\n😴 **Сон:** Минимум 7.5 часов, ложись до 23:00\n🧴 **Уход:** Гиалуроновая кислота + SPF 50 каждое утро\n💪 **Упражнения:** Массаж лица 5 минут ежедневно\n\nНачни с этого, и через неделю увидишь первые изменения! 💪',
    timestamp: new Date(Date.now() - 3300000),
  },
];

export const mockAchievements: AchievementBadge[] = [
  { id: '1', name: 'Первый скан', description: 'Выполнить первый анализ лица', icon: '📸', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 56) },
  { id: '2', name: 'Неделя 1', description: '7 дней подряд', icon: '🔥', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 49) },
  { id: '3', name: 'Прогресс +0.5', description: 'Улучшить Chad Score на 0.5', icon: '📈', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 42) },
  { id: '4', name: 'Кожа 5/10', description: 'Довести качество кожи до 5', icon: '✨', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 35) },
  { id: '5', name: 'Месяц силы', description: '30 дней подряд', icon: '💪', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 26) },
  { id: '6', name: 'Chad Score 4+', description: 'Достичь Chad Score 4.0', icon: '🏅', unlocked: true, unlockedAt: new Date(Date.now() - 86400000 * 14) },
  { id: '7', name: 'Симметрист', description: 'Улучшить симметрию до 6/10', icon: '⚖️', unlocked: false },
  { id: '8', name: 'Челюсть 6/10', description: 'Довести челюсть до 6', icon: '🦴', unlocked: false },
  { id: '9', name: 'Chad Score 6+', description: 'Достичь Chad Score 6.0', icon: '👑', unlocked: false },
  { id: '10', name: '100 дней', description: '100 дней подряд', icon: '🏆', unlocked: false },
];

export const mockChecklist: ChecklistItem[] = [
  { id: '1', text: 'Контрастный душ для лица', completed: false, category: 'skin' },
  { id: '2', text: 'Массаж лица 5 минут', completed: false, category: 'exercise' },
  { id: '3', text: 'Выпить 2.5л воды', completed: true, category: 'nutrition' },
  { id: '4', text: 'Не есть сахар', completed: true, category: 'nutrition' },
  { id: '5', text: 'Нанести SPF 50', completed: false, category: 'skin' },
  { id: '6', text: 'Лечь до 23:00', completed: false, category: 'sleep' },
  { id: '7', text: 'Гиалуроновая кислота', completed: false, category: 'skin' },
  { id: '8', text: 'Упражнение для челюсти', completed: false, category: 'exercise' },
];

export const mockWeeklyProgress: WeeklyProgress[] = [
  { week: 1, date: '7 янв', chadScore: 3.1, metrics: { bone: 2, jawline: 1.5, skin: 3, leanness: 1.5, eyes: 4.5, symmetry: 3.5 } },
  { week: 2, date: '14 янв', chadScore: 3.4, metrics: { bone: 2.5, jawline: 1.8, skin: 3.5, leanness: 1.8, eyes: 4.8, symmetry: 3.8 } },
  { week: 3, date: '21 янв', chadScore: 3.6, metrics: { bone: 3, jawline: 2, skin: 3.8, leanness: 2, eyes: 5, symmetry: 4 } },
  { week: 4, date: '28 янв', chadScore: 3.8, metrics: { bone: 3.2, jawline: 2.3, skin: 4, leanness: 2.3, eyes: 5.2, symmetry: 4.3 } },
  { week: 5, date: '4 фев', chadScore: 3.9, metrics: { bone: 3.5, jawline: 2.5, skin: 4.3, leanness: 2.5, eyes: 5.5, symmetry: 4.5 } },
  { week: 6, date: '11 фев', chadScore: 4.0, metrics: { bone: 3.8, jawline: 2.7, skin: 4.5, leanness: 2.7, eyes: 5.7, symmetry: 4.7 } },
  { week: 7, date: '18 фев', chadScore: 4.1, metrics: { bone: 3.9, jawline: 2.9, skin: 4.8, leanness: 2.8, eyes: 5.8, symmetry: 4.8 } },
  { week: 8, date: '25 фев', chadScore: 4.2, metrics: { bone: 4, jawline: 3, skin: 5, leanness: 3, eyes: 6, symmetry: 5 } },
];

export const mockHeatmapData: number[][] = (() => {
  // 7 rows (days of week) x 12 columns (weeks)
  const data: number[][] = [];
  for (let day = 0; day < 7; day++) {
    const row: number[] = [];
    for (let week = 0; week < 12; week++) {
      // More recent weeks have higher activity
      const base = week > 6 ? 0.7 : week > 3 ? 0.4 : 0.2;
      row.push(Math.random() < base ? (Math.random() < 0.5 ? 2 : 1) : 0);
    }
    data.push(row);
  }
  // Last 8 weeks should be more active
  for (let day = 0; day < 7; day++) {
    for (let week = 4; week < 12; week++) {
      if (Math.random() > 0.2) {
        data[day][week] = Math.random() < 0.4 ? 2 : 1;
      }
    }
  }
  return data;
})();

export const transformationTips: Record<string, string[]> = {
  '30': [
    'Снижение натрия уберёт отёки за 7-10 дней',
    'Контрастный душ подтянет кожу за 2 недели',
    'Массаж лица даст видимый результат за 3 недели',
    'SPF 50 предотвратит дальнейшее фотостарение',
  ],
  '90': [
    'Стабильный режим сна перестроит гормональный фон',
    'Правильное питание снизит процент жира на лице',
    'Мышцы лица окрепнут от регулярных упражнений',
    'Кожа полностью обновится за 28-дневный цикл × 3',
  ],
  'max': [
    'Максимальный потенциал при полной дисциплине',
    'Сочетание всех практик даёт синергетический эффект',
    'Возможна помощь профессионалов (косметолог, ортодонт)',
    'Генетический потолок — твой реальный максимум',
  ],
};
