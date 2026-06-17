# پرامپت جامع برای ساخت برنامه برنامه‌ریزی و نوت‌برداری فارسی (PWA)

---

## 🎯 هدف کلی پروژه

یک اپلیکیشن وب پیشرفته (PWA) به زبان فارسی بساز که جایگزین کامل ابزارهای برنامه‌ریزی، نوت‌برداری و مدیریت وظایف باشد. این اپلیکیشن الهام گرفته از Obsidian، Notion و Things 3 بوده و کاملاً فارسی، RTL و شخصی‌سازی‌پذیر است.

---

## 🏗️ Stack فنی

```
Frontend: React 18 + TypeScript
Styling: Tailwind CSS + CSS Variables (برای تم‌بندی)
State Management: Zustand
Routing: React Router v6
Database (Local): IndexedDB via Dexie.js
PWA: Vite PWA Plugin + Workbox
Icons: Lucide React
Date (Jalali): date-fns-jalali
Rich Text Editor: TipTap
Charts: Recharts
Drag & Drop: @dnd-kit/core
Fonts: Vazirmatn (فارسی) + Outfit (لاتین)
Build Tool: Vite
```

---

## 📁 ساختار پروژه

```
persian-planner/
├── public/
│   ├── manifest.json
│   ├── icons/
│   │   ├── icon-72x72.png
│   │   ├── icon-96x96.png
│   │   ├── icon-128x128.png
│   │   ├── icon-144x144.png
│   │   ├── icon-152x152.png
│   │   ├── icon-192x192.png
│   │   ├── icon-384x384.png
│   │   └── icon-512x512.png
│   └── screenshots/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MainContent.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── CommandPalette.tsx
│   │   │   └── RightPanel.tsx
│   │   ├── dashboard/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── DailyOverview.tsx
│   │   │   ├── WeeklyStats.tsx
│   │   │   ├── HabitTracker.tsx
│   │   │   └── QuoteWidget.tsx
│   │   ├── calendar/
│   │   │   ├── CalendarView.tsx
│   │   │   ├── MonthView.tsx
│   │   │   ├── WeekView.tsx
│   │   │   ├── DayView.tsx
│   │   │   └── AgendaView.tsx
│   │   ├── notes/
│   │   │   ├── NoteEditor.tsx
│   │   │   ├── NotesList.tsx
│   │   │   ├── NoteCard.tsx
│   │   │   ├── FolderTree.tsx
│   │   │   └── TagsManager.tsx
│   │   ├── tasks/
│   │   │   ├── TaskBoard.tsx          ← Kanban
│   │   │   ├── TaskList.tsx
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   └── TaskFilters.tsx
│   │   ├── habits/
│   │   │   ├── HabitsList.tsx
│   │   │   ├── HabitForm.tsx
│   │   │   └── HabitCalendar.tsx
│   │   ├── journal/
│   │   │   ├── JournalEntry.tsx
│   │   │   ├── JournalList.tsx
│   │   │   └── MoodTracker.tsx
│   │   ├── goals/
│   │   │   ├── GoalsList.tsx
│   │   │   ├── GoalDetail.tsx
│   │   │   └── GoalProgress.tsx
│   │   ├── pomodoro/
│   │   │   ├── PomodoroTimer.tsx
│   │   │   └── PomodoroStats.tsx
│   │   ├── settings/
│   │   │   ├── SettingsPage.tsx
│   │   │   ├── ThemeSettings.tsx
│   │   │   ├── ProfileSettings.tsx
│   │   │   └── DataSettings.tsx
│   │   └── shared/
│   │       ├── Modal.tsx
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Select.tsx
│   │       ├── Badge.tsx
│   │       ├── Avatar.tsx
│   │       ├── Tooltip.tsx
│   │       ├── ContextMenu.tsx
│   │       ├── EmptyState.tsx
│   │       └── LoadingSpinner.tsx
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── useTasks.ts
│   │   ├── useNotes.ts
│   │   ├── useCalendar.ts
│   │   ├── useHabits.ts
│   │   ├── useJournal.ts
│   │   ├── useGoals.ts
│   │   ├── usePomodoro.ts
│   │   ├── useSearch.ts
│   │   ├── useKeyboard.ts
│   │   └── useNotifications.ts
│   ├── store/
│   │   ├── appStore.ts
│   │   ├── tasksStore.ts
│   │   ├── notesStore.ts
│   │   ├── calendarStore.ts
│   │   ├── habitsStore.ts
│   │   ├── journalStore.ts
│   │   ├── goalsStore.ts
│   │   └── settingsStore.ts
│   ├── db/
│   │   ├── database.ts              ← Dexie.js setup
│   │   ├── schemas.ts
│   │   └── migrations.ts
│   ├── utils/
│   │   ├── dateUtils.ts             ← جلالی + میلادی
│   │   ├── colorUtils.ts
│   │   ├── exportUtils.ts           ← JSON, CSV, Markdown
│   │   ├── importUtils.ts
│   │   ├── searchUtils.ts
│   │   └── notificationUtils.ts
│   ├── types/
│   │   ├── index.ts
│   │   ├── task.types.ts
│   │   ├── note.types.ts
│   │   ├── calendar.types.ts
│   │   ├── habit.types.ts
│   │   └── goal.types.ts
│   └── styles/
│       ├── globals.css
│       ├── themes.css
│       └── typography.css
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 طراحی UI/UX

### پالت رنگی و تم‌ها

**باید ۵ تم کامل پیاده‌سازی شود:**

```css
/* تم پیش‌فرض: تاریک حرفه‌ای (Obsidian-inspired) */
--bg-primary: #0f0f10;
--bg-secondary: #1a1a1f;
--bg-tertiary: #242428;
--bg-elevated: #2d2d35;
--border-subtle: #2e2e38;
--border-default: #3d3d4a;
--accent-primary: #6c63ff;
--accent-secondary: #a78bfa;
--accent-glow: rgba(108, 99, 255, 0.15);
--text-primary: #f0f0f5;
--text-secondary: #a0a0b0;
--text-muted: #606070;
--success: #22c55e;
--warning: #f59e0b;
--danger: #ef4444;
--info: #3b82f6;

/* تم روشن مینیمال */
--bg-primary: #fafafa;
--bg-secondary: #f4f4f5;
--bg-tertiary: #e4e4e7;
--bg-elevated: #ffffff;
--border-subtle: #e4e4e7;
--border-default: #d4d4d8;
--accent-primary: #6c63ff;
--text-primary: #18181b;
--text-secondary: #71717a;

/* تم سبز طبیعت */
/* تم آبی اقیانوس */
/* تم گرم غروب */
```

### فونت‌ها

```css
/* فارسی */
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap');

/* لاتین و اعداد */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');

body {
  font-family: 'Vazirmatn', 'Outfit', sans-serif;
  direction: rtl;
}
```

### اصول طراحی

```
1. RTL کامل - تمام چیدمان‌ها از راست به چپ
2. Glassmorphism ظریف روی کارت‌ها
3. Micro-animations روی هر تعامل کاربر
4. Skeleton loading برای همه داده‌ها
5. Mobile-first با breakpoints دقیق
6. سایه‌های لایه‌ای (layer shadows)
7. Gradient borders روی المان‌های active
8. Smooth transitions 200ms cubic-bezier
```

---

## 📐 Layout اصلی

```
┌─────────────────────────────────────────────────────┐
│  SIDEBAR (260px)  │      MAIN CONTENT      │ PANEL  │
│                   │                        │(320px) │
│  [پروفایل کاربر]  │  [Header + Search]     │        │
│                   │                        │[زمینه] │
│  • داشبورد        │                        │[تگ‌ها] │
│  • تقویم          │   محتوای اصلی          │[لینک] │
│  • یادداشت‌ها     │                        │        │
│  • وظایف          │                        │        │
│  • عادت‌ها        │                        │        │
│  • ژورنال         │                        │        │
│  • اهداف          │                        │        │
│  • پومودورو       │                        │        │
│                   │                        │        │
│  [تنظیمات]        │                        │        │
└─────────────────────────────────────────────────────┘
```

**موبایل:** Sidebar به Bottom Navigation تبدیل می‌شود.

---

## 🗃️ مدل داده

### Task (وظیفه)

```typescript
interface Task {
  id: string;                        // uuid
  title: string;
  description?: string;              // Rich text
  status: 'inbox' | 'today' | 'scheduled' | 'someday' | 'done' | 'cancelled';
  priority: 'none' | 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: Date;                    // تاریخ سررسید
  dueTime?: string;                  // ساعت سررسید
  scheduledDate?: Date;              // تاریخ برنامه‌ریزی‌شده
  completedAt?: Date;
  tags: string[];
  projectId?: string;
  parentId?: string;                 // برای sub-tasks
  subtasks: Task[];
  recurrence?: RecurrenceRule;       // تکرار
  reminderMinutes?: number;          // یادآوری
  estimatedMinutes?: number;         // تخمین زمان
  actualMinutes?: number;            // زمان واقعی
  energy: 'low' | 'medium' | 'high'; // سطح انرژی مورد نیاز
  notes?: string;
  attachments?: Attachment[];
  checklist?: ChecklistItem[];
  linkedNoteIds?: string[];
  color?: string;
  emoji?: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  order: number;                     // برای drag & drop
}
```

### Note (یادداشت)

```typescript
interface Note {
  id: string;
  title: string;
  content: string;                   // TipTap JSON
  contentText: string;               // plain text برای جستجو
  folderId?: string;
  tags: string[];
  isPinned: boolean;
  isFavorite: boolean;
  isArchived: boolean;
  isTemplate: boolean;
  linkedNoteIds: string[];           // Bidirectional links (مثل Obsidian)
  backlinks: string[];               // یادداشت‌هایی که به این لینک دارند
  mentionedTaskIds: string[];
  coverImage?: string;
  emoji?: string;
  color?: string;
  wordCount: number;
  readingTimeMinutes: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  userId: string;
}
```

### Calendar Event (رویداد تقویم)

```typescript
interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  isAllDay: boolean;
  location?: string;
  color: string;
  category: string;
  recurrence?: RecurrenceRule;
  reminder?: number;
  linkedTaskIds?: string[];
  linkedNoteIds?: string[];
  attendees?: string[];
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}
```

### Habit (عادت)

```typescript
interface Habit {
  id: string;
  name: string;
  description?: string;
  icon: string;
  color: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'custom';
  targetDays?: number[];             // 0=شنبه ... 6=جمعه
  targetCount: number;               // تعداد هدف
  unit: string;                      // 'بار' | 'دقیقه' | 'لیوان' | ...
  streak: number;                    // رشته فعلی
  longestStreak: number;
  completions: HabitCompletion[];
  reminderTime?: string;
  isArchived: boolean;
  order: number;
  createdAt: Date;
  userId: string;
}

interface HabitCompletion {
  date: string;                      // YYYY-MM-DD
  count: number;
  note?: string;
}
```

### Journal (ژورنال)

```typescript
interface JournalEntry {
  id: string;
  date: Date;
  content: string;                   // TipTap JSON
  contentText: string;
  mood: 1 | 2 | 3 | 4 | 5;         // 1=خیلی بد, 5=عالی
  moodEmoji: string;
  energy: 1 | 2 | 3 | 4 | 5;
  gratitude: string[];               // لیست قدردانی
  highlights: string[];              // نکات مثبت روز
  improvements: string[];            // نکات بهبود
  tags: string[];
  weather?: string;
  location?: string;
  isPrivate: boolean;
  photos?: string[];                 // base64
  linkedTaskIds?: string[];
  wordCount: number;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}
```

### Goal (هدف)

```typescript
interface Goal {
  id: string;
  title: string;
  description?: string;
  category: string;                  // شغلی | شخصی | سلامتی | مالی | ...
  type: 'quantitative' | 'qualitative' | 'habit-based';
  targetValue?: number;
  currentValue?: number;
  unit?: string;
  startDate: Date;
  targetDate: Date;
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  milestones: Milestone[];
  linkedHabitIds?: string[];
  linkedTaskIds?: string[];
  linkedNoteIds?: string[];
  color: string;
  emoji: string;
  progress: number;                  // 0-100
  checkIns: GoalCheckIn[];
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}
```

---

## 🔧 ویژگی‌های اصلی

### ۱. داشبورد هوشمند

```
✅ خوشامدگویی شخصی بر اساس زمان روز (صبح/ظهر/عصر/شب)
✅ نمایش تاریخ شمسی و میلادی به صورت همزمان
✅ خلاصه وظایف امروز با نوار پیشرفت
✅ عادت‌های امروز با وضعیت فوری
✅ رویدادهای پیش رو (۳ مورد بعدی)
✅ آمار هفتگی (وظایف تکمیل‌شده، نوت‌های نوشته‌شده)
✅ نقل‌قول روزانه انگیزشی (فارسی)
✅ آب‌وهوا (اختیاری با API)
✅ Focus Mode: فقط مهم‌ترین ۳ وظیفه روز
✅ ویجت پومودورو کوچک
```

### ۲. مدیریت وظایف (Task Manager)

```
✅ Inbox → Today → Scheduled → Someday pipeline (مثل Things 3)
✅ کانبان بورد با Drag & Drop کامل
✅ نمای لیست، گرید و بورد
✅ فیلتر پیشرفته (تاریخ، اولویت، تگ، پروژه، وضعیت)
✅ جستجوی آنی در وظایف
✅ Sub-tasks نامحدود (درختی)
✅ وظایف تکرارشونده (روزانه/هفتگی/ماهانه/سفارشی)
✅ تخمین و ردیابی زمان
✅ پروژه‌ها با رنگ و آیکون
✅ Quick Add با shortcut (Ctrl+N)
✅ تگ‌بندی رنگی
✅ اولویت‌بندی 4 سطحی
✅ یادآوری با Notification API
✅ لینک دادن وظیفه به یادداشت
✅ Batch actions (انتخاب چندتایی)
✅ سطل آشغال و بازیابی
```

### ۳. یادداشت‌ها (Notes)

```
✅ ویرایشگر غنی TipTap با ابزارهای کامل:
   - Bold, Italic, Underline, Strikethrough
   - Heading H1-H6
   - Bullet list, Ordered list, Task list
   - Code block با syntax highlighting
   - Quote block
   - Table (قابل ویرایش)
   - Image embed
   - Divider
   - Text color & highlight
   - Link
✅ پوشه‌بندی سلسله‌مراتبی (نامحدود)
✅ [[wiki-link]] مثل Obsidian (لینک دوطرفه بین یادداشت‌ها)
✅ Backlinks panel (کدام یادداشت‌ها به اینجا لینک دارند)
✅ Graph View (نمای گراف لینک‌های بین یادداشت‌ها) - ساده
✅ تگ‌بندی با # (مثل Obsidian)
✅ قالب‌های از پیش تعریف‌شده:
   - جلسه
   - پروژه
   - تحقیق
   - دستورالعمل
   - مصاحبه
✅ پین و علاقه‌مندی
✅ آرشیو
✅ جستجوی Full-text
✅ آمار کلمات و زمان مطالعه
✅ Export به Markdown, PDF, TXT
✅ Focus Mode (ویرایش تمام‌صفحه)
✅ نمای Split (دو یادداشت کنار هم)
✅ تاریخچه نسخه‌ها (۳۰ نسخه آخر)
```

### ۴. تقویم جامع

```
✅ نمای روزانه / هفتگی / ماهانه / سالانه / آجندا
✅ تقویم شمسی (جلالی) با تبدیل خودکار
✅ رنگ‌بندی رویدادها
✅ Drag & Drop رویدادها
✅ رویدادهای چند‌روزه
✅ رویدادهای تکرارشونده
✅ نمایش وظایف در تقویم
✅ نمایش تعطیلات رسمی ایران
✅ Mini calendar در sidebar
✅ Quick event creation (کلیک روی خانه)
✅ Time blocking (بلاک کردن زمان)
```

### ۵. عادت‌پایی (Habit Tracker)

```
✅ تعریف عادت با آیکون، رنگ، هدف
✅ نمای ماتریس (GitHub-style heatmap)
✅ رشته پیوسته (streak) با انیمیشن آتش 🔥
✅ آمار کامل: بهترین رشته، نرخ موفقیت، میانگین
✅ عادت‌های روزانه/هفتگی/ماهانه
✅ یادآوری برای هر عادت
✅ ثبت کمّی (مثلاً ۸ لیوان آب)
✅ Note برای هر ثبت
✅ دسته‌بندی عادت‌ها
✅ Progress chart ماهانه
```

### ۶. ژورنال (روزانه)

```
✅ ورودی روزانه با ویرایشگر غنی
✅ ردیابی خُلق و خو (mood) با ۵ سطح + ایموجی
✅ ردیابی سطح انرژی
✅ بخش قدردانی (Gratitude)
✅ نکات مثبت روز
✅ نکات بهبود
✅ Mood chart ماهانه
✅ Word cloud از تگ‌ها
✅ "این روز در سال‌های گذشته" (On This Day)
✅ قابلیت خصوصی (رمزگذاری اختیاری)
✅ جستجو در ژورنال‌ها
✅ Export ژورنال‌ها
```

### ۷. مدیریت اهداف (Goals)

```
✅ تعریف هدف با دسته، زمان‌بندی، نوع
✅ Milestones زیر هر هدف
✅ نمودار پیشرفت بصری
✅ Check-in هفتگی
✅ لینک به عادت‌ها و وظایف
✅ اهداف کمّی با نمودار
✅ اهداف کیفی با چک‌لیست
✅ Review ماهانه و فصلی
✅ نمای Roadmap
```

### ۸. پومودورو

```
✅ تایمر 25/5/15 دقیقه (قابل تنظیم)
✅ صدای آرامش‌بخش در پس‌زمینه (باران/جنگل/کافه)
✅ لینک پومودورو به وظیفه خاص
✅ آمار روزانه و هفتگی
✅ اعلان پایان جلسه
✅ حالت تمام‌صفحه
✅ سابقه جلسات
```

### ۹. Command Palette

```
✅ باز شدن با Ctrl+K
✅ جستجوی سریع در همه محتوا
✅ اجرای دستورات سریع:
   - ایجاد وظیفه جدید
   - ایجاد یادداشت جدید
   - رفتن به تاریخ
   - تغییر تم
   - تغییر حالت نمایش
   - ورودی ژورنال امروز
   - شروع پومودورو
```

### ۱۰. تنظیمات و شخصی‌سازی

```
✅ پروفایل کاربر (نام، عکس، اهداف)
✅ ۵ تم رنگی + تم سفارشی
✅ اندازه فونت (کوچک/متوسط/بزرگ)
✅ Compact/Comfortable/Spacious density
✅ شروع هفته (شنبه/یکشنبه/دوشنبه)
✅ فرمت تاریخ (شمسی/میلادی/هر دو)
✅ ساعت ۱۲/۲۴ ساعته
✅ صدا (روشن/خاموش)
✅ Notification settings
✅ اتصال حساب‌های خارجی (Google Calendar - اختیاری)
✅ Export کامل داده‌ها (JSON)
✅ Import داده‌ها
✅ پشتیبان‌گیری خودکار محلی
✅ Data usage statistics
```

---

## 🔄 PWA Configuration

### manifest.json

```json
{
  "name": "پلنر - برنامه‌ریزی هوشمند",
  "short_name": "پلنر",
  "description": "برنامه جامع برنامه‌ریزی، یادداشت‌برداری و مدیریت وظایف به زبان فارسی",
  "theme_color": "#6c63ff",
  "background_color": "#0f0f10",
  "display": "standalone",
  "orientation": "portrait-primary",
  "scope": "/",
  "start_url": "/",
  "lang": "fa",
  "dir": "rtl",
  "categories": ["productivity", "utilities"],
  "icons": [
    { "src": "icons/icon-72x72.png", "sizes": "72x72", "type": "image/png" },
    { "src": "icons/icon-96x96.png", "sizes": "96x96", "type": "image/png" },
    { "src": "icons/icon-128x128.png", "sizes": "128x128", "type": "image/png" },
    { "src": "icons/icon-144x144.png", "sizes": "144x144", "type": "image/png" },
    { "src": "icons/icon-152x152.png", "sizes": "152x152", "type": "image/png" },
    { "src": "icons/icon-192x192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
    { "src": "icons/icon-384x384.png", "sizes": "384x384", "type": "image/png" },
    { "src": "icons/icon-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable" }
  ],
  "shortcuts": [
    {
      "name": "وظیفه جدید",
      "url": "/?action=new-task",
      "icons": [{ "src": "icons/shortcut-task.png", "sizes": "96x96" }]
    },
    {
      "name": "یادداشت جدید",
      "url": "/?action=new-note",
      "icons": [{ "src": "icons/shortcut-note.png", "sizes": "96x96" }]
    },
    {
      "name": "ژورنال امروز",
      "url": "/journal/today",
      "icons": [{ "src": "icons/shortcut-journal.png", "sizes": "96x96" }]
    }
  ],
  "screenshots": [
    { "src": "screenshots/dashboard.png", "sizes": "1280x800", "type": "image/png", "form_factor": "wide" },
    { "src": "screenshots/mobile.png", "sizes": "390x844", "type": "image/png", "form_factor": "narrow" }
  ]
}
```

### vite.config.ts (PWA)

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],
      manifest: false, // از public/manifest.json استفاده می‌کنیم
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      },
      devOptions: { enabled: true }
    })
  ]
});
```

---

## 💾 Database Schema (Dexie.js)

```typescript
// src/db/database.ts
import Dexie, { Table } from 'dexie';

export class PersianPlannerDB extends Dexie {
  tasks!: Table<Task>;
  notes!: Table<Note>;
  folders!: Table<Folder>;
  tags!: Table<Tag>;
  events!: Table<CalendarEvent>;
  habits!: Table<Habit>;
  habitCompletions!: Table<HabitCompletion>;
  journal!: Table<JournalEntry>;
  goals!: Table<Goal>;
  pomodoroSessions!: Table<PomodoroSession>;
  settings!: Table<Settings>;
  users!: Table<UserProfile>;

  constructor() {
    super('PersianPlannerDB');
    this.version(1).stores({
      tasks: '++id, status, priority, dueDate, projectId, parentId, userId, *tags, createdAt, updatedAt',
      notes: '++id, folderId, userId, isPinned, isFavorite, isArchived, *tags, createdAt, updatedAt',
      folders: '++id, parentId, userId, name',
      tags: '++id, name, color, userId',
      events: '++id, startDate, endDate, userId, *category, createdAt',
      habits: '++id, frequency, isArchived, userId, order',
      habitCompletions: '++id, habitId, date',
      journal: '++id, date, mood, energy, userId, *tags, createdAt',
      goals: '++id, status, category, targetDate, userId, createdAt',
      pomodoroSessions: '++id, taskId, startTime, endTime, userId',
      settings: '++id, userId',
      users: '++id, createdAt'
    });
  }
}

export const db = new PersianPlannerDB();
```

---

## 🎯 جزئیات پیاده‌سازی مهم

### ۱. RTL و فارسی

```css
/* globals.css */
html {
  direction: rtl;
  font-feature-settings: 'ss01' 1, 'ss02' 1;
}

/* اعداد فارسی در تقویم */
.persian-number {
  font-feature-settings: 'ss01' 1;
}

/* برای محتوایی که LTR است (کد، ایمیل) */
.force-ltr {
  direction: ltr;
  text-align: left;
  unicode-bidi: bidi-override;
}
```

### ۲. تبدیل تاریخ جلالی

```typescript
// src/utils/dateUtils.ts
import { format, toJalali, fromJalali } from 'date-fns-jalali';
import { formatInTimeZone } from 'date-fns-tz';

export const formatPersianDate = (date: Date): string => {
  return format(date, 'EEEE، d MMMM yyyy', { locale: faIR });
};

export const formatPersianShort = (date: Date): string => {
  return format(date, 'd MMM', { locale: faIR });
};

export const getPersianDayName = (date: Date): string => {
  const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
  return days[date.getDay()];
};

export const getIranianHolidays = (year: number): string[] => {
  // لیست تعطیلات رسمی ایران
  return [...];
};
```

### ۳. Offline-First Architecture

```typescript
// تمام عملیات ابتدا روی IndexedDB اعمال می‌شوند
// سپس در صورت اتصال به اینترنت، sync می‌شوند

const createTask = async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
  const newTask: Task = {
    ...task,
    id: crypto.randomUUID(),
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  await db.tasks.add(newTask);
  useTasksStore.getState().addTask(newTask);
  
  return newTask;
};
```

### ۴. Keyboard Shortcuts

```typescript
// Ctrl+K → Command Palette
// Ctrl+N → New Task
// Ctrl+Shift+N → New Note
// Ctrl+J → Journal امروز
// Ctrl+P → Pomodoro
// Ctrl+/ → Toggle Sidebar
// Esc → بستن modal
// F → Focus Mode
```

### ۵. Notifications

```typescript
const scheduleNotification = async (task: Task) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const registration = await navigator.serviceWorker.ready;
    const triggerTime = task.dueDate!.getTime() - (task.reminderMinutes! * 60 * 1000);
    
    await registration.showNotification(`یادآوری: ${task.title}`, {
      body: `این وظیفه تا ${formatPersianDate(task.dueDate!)} باید انجام شود`,
      icon: '/icons/icon-192x192.png',
      badge: '/icons/badge-72x72.png',
      dir: 'rtl',
      lang: 'fa',
      tag: `task-${task.id}`,
      actions: [
        { action: 'done', title: '✅ انجام شد' },
        { action: 'snooze', title: '⏰ ۱۵ دقیقه دیگر' }
      ]
    });
  }
};
```

---

## 📱 Mobile UX

```
1. Bottom Navigation (5 آیتم اصلی)
2. Swipe gestures:
   - Swipe راست روی تسک → علامت‌گذاری کامل‌شده
   - Swipe چپ روی تسک → حذف/آرشیو
   - Swipe down → Refresh
3. Floating Action Button (FAB) برای اضافه کردن سریع
4. Pull-to-refresh
5. Long press → Context menu
6. Haptic feedback (vibration API)
7. Touch-optimized tap targets (حداقل 44px)
```

---

## 🌟 Animations و Micro-interactions

```typescript
// تمام انیمیشن‌ها باید:
// 1. از CSS transitions با cubic-bezier استفاده کنند
// 2. در صورت prefer-reduced-motion غیرفعال شوند
// 3. کمتر از 300ms طول بکشند

// چک‌مارک وظیفه
.task-checkbox:checked + .task-title {
  animation: strikethrough 300ms ease-out forwards;
  text-decoration: line-through;
  opacity: 0.5;
}

// ظاهر شدن کارت‌ها
.card-enter {
  animation: slideInUp 200ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

// Streak fire animation
.streak-fire {
  animation: flicker 1s ease-in-out infinite alternate;
}
```

---

## 📤 Export/Import

```typescript
// Export به JSON کامل
const exportAllData = async () => {
  const data = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    tasks: await db.tasks.toArray(),
    notes: await db.notes.toArray(),
    events: await db.events.toArray(),
    habits: await db.habits.toArray(),
    journal: await db.journal.toArray(),
    goals: await db.goals.toArray(),
    settings: await db.settings.toArray()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  // trigger download
};

// Export یادداشت‌ها به Markdown (سازگار با Obsidian)
const exportNoteToMarkdown = (note: Note): string => {
  return `---
title: ${note.title}
tags: [${note.tags.join(', ')}]
created: ${note.createdAt.toISOString()}
updated: ${note.updatedAt.toISOString()}
---

${convertTipTapToMarkdown(note.content)}
`;
};
```

---

## 🔐 Privacy و Security

```
1. تمام داده‌ها فقط روی دستگاه کاربر ذخیره می‌شوند (IndexedDB)
2. هیچ داده‌ای به سرور ارسال نمی‌شود (مگر با انتخاب کاربر)
3. ژورنال با PIN قابل قفل است (Web Crypto API)
4. Passphrase encryption برای backup
```

---

## 📋 لیست کامل package.json

```json
{
  "name": "persian-planner",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext ts,tsx"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "zustand": "^4.5.4",
    "dexie": "^3.2.7",
    "dexie-react-hooks": "^1.1.7",
    "@tiptap/react": "^2.5.9",
    "@tiptap/pm": "^2.5.9",
    "@tiptap/starter-kit": "^2.5.9",
    "@tiptap/extension-placeholder": "^2.5.9",
    "@tiptap/extension-character-count": "^2.5.9",
    "@tiptap/extension-color": "^2.5.9",
    "@tiptap/extension-highlight": "^2.5.9",
    "@tiptap/extension-image": "^2.5.9",
    "@tiptap/extension-link": "^2.5.9",
    "@tiptap/extension-table": "^2.5.9",
    "@tiptap/extension-table-cell": "^2.5.9",
    "@tiptap/extension-table-header": "^2.5.9",
    "@tiptap/extension-table-row": "^2.5.9",
    "@tiptap/extension-task-item": "^2.5.9",
    "@tiptap/extension-task-list": "^2.5.9",
    "@tiptap/extension-text-align": "^2.5.9",
    "@tiptap/extension-text-style": "^2.5.9",
    "@tiptap/extension-typography": "^2.5.9",
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "date-fns": "^3.6.0",
    "date-fns-jalali": "^3.6.0",
    "recharts": "^2.12.7",
    "lucide-react": "^0.400.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.4.0",
    "uuid": "^10.0.0",
    "fuse.js": "^7.0.0",
    "immer": "^10.1.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/uuid": "^10.0.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3",
    "vite": "^5.3.4",
    "vite-plugin-pwa": "^0.20.1",
    "workbox-window": "^7.1.0",
    "eslint": "^9.7.0",
    "@typescript-eslint/eslint-plugin": "^7.16.1"
  }
}
```

---

## 🔑 نکات حیاتی برای AI Agent

```
1. تمام متون، برچسب‌ها، placeholder‌ها باید فارسی باشند
2. direction: rtl روی root element
3. تقویم باید پیش‌فرض شمسی نمایش دهد
4. هیچ داده‌ای نباید به سرور خارجی ارسال شود
5. برنامه باید کاملاً Offline کار کند
6. تمام تصاویر آیکون PWA باید ساخته شوند (SVG → PNG)
7. Service Worker باید کش اگرسیو داشته باشد
8. هر بخش باید Empty State زیبای فارسی داشته باشد
9. Loading state برای همه داده‌ها
10. Error boundary برای هر component اصلی
11. Responsive کامل: 320px تا 4K
12. تست روی iOS Safari و Android Chrome (PWA installability)
13. Lighthouse score باید بالای 90 در همه بخش‌ها باشد
14. اعداد در تقویم و آمار باید به فارسی تبدیل شوند
15. هفته از شنبه شروع می‌شود (ایران)
```

---

## 📊 صفحه آمار و گزارش‌ها

```
✅ نمودار وظایف تکمیل‌شده هفتگی (Bar chart)
✅ نمودار خُلق و خو ماهانه (Line chart)
✅ Heatmap فعالیت سالانه (مثل GitHub)
✅ نمودار توزیع وظایف بر اساس پروژه (Pie chart)
✅ آمار نوشتن (کلمات روزانه)
✅ بهترین روزهای هفته
✅ ساعت‌های پربازده روز
✅ خلاصه هفتگی/ماهانه قابل share
```

---

## 🌐 آماده‌سازی برای Deploy

```bash
# Build نهایی
npm run build

# پوشه dist را روی:
# - Vercel (پیشنهادی)
# - Netlify
# - GitHub Pages
# - هر هاستینگ استاتیک
# deploy کنید

# HTTPS اجباری است برای PWA
```

---

## 📝 داکیومنت مورد نیاز در پایان پروژه

پس از ساخت کامل پروژه، یک فایل `DOCUMENTATION.md` در root پروژه بساز که شامل:

```
1. معرفی پروژه
2. پیش‌نیازها (Node.js 20+, npm 10+)
3. نصب و راه‌اندازی محلی
4. ساختار پروژه (توضیح هر پوشه)
5. نحوه اضافه کردن تم جدید
6. نحوه اضافه کردن ماژول جدید
7. راهنمای Deploy روی Vercel
8. راهنمای نصب PWA روی موبایل (iOS/Android)
9. نحوه Backup و Restore داده‌ها
10. Keyboard shortcuts کامل
11. FAQ
12. Roadmap آینده
13. License
```

---

**اجرا کن و یک برنامه‌ریزی‌کننده فارسی جهانی بساز! 🚀**
