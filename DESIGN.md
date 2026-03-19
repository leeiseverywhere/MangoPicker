# Mangopicker Design System

> Warm minimal + Linear structure. 망고처럼 따뜻하고, 도구처럼 명확하게.

Version: 1.0.0 | Last updated: 2026-03-19

---

## Brand

- **App name:** Mangopicker
- **Logo:** 망고 실루엣 + 체크마크 (SVG, 32×32 기본)
- **Mood:** 따뜻한 미니멀 + Linear 구조감
- **Voice:** 친근하고 직접적인 코치. "해보자", "잘했어요", "오늘도 수고했어요"

---

## Color Tokens

### Primitives

```css
/* Background */
--color-bg:           #F5F0E8;  /* 크림 — 앱 전체 베이스 */
--color-bg-card:      #FFFFFF;  /* 카드, 입력창, 사이드바 */
--color-bg-elevated:  #FDFAF5;  /* 사이드바, 하단탭 배경 */
--color-bg-hover:     #FFF4DC;  /* hover 상태 — 연한 망고 */
--color-bg-selected:  #FEF0C7;  /* 선택된 항목 배경 */

/* Accent — Mango Orange */
--color-accent:       #F0A500;  /* 주요 버튼, 활성 탭, 포인트 */
--color-accent-hover: #D99400;  /* accent hover/pressed */
--color-accent-light: #FEF3DC;  /* 배지, 태그, 소프트 강조 */
--color-accent-text:  #7A5200;  /* accent 위 텍스트 (dark bg) */

/* Text */
--color-text:         #1A1A1A;  /* 주요 텍스트 */
--color-text-sub:     #6B6560;  /* 보조 텍스트, 라벨 */
--color-text-muted:   #A09890;  /* placeholder, 비활성 */
--color-text-inverse: #FFFFFF;  /* 다크 배경 위 텍스트 */

/* Border */
--color-border:       #E5DFD5;  /* 기본 보더 (카드, 인풋) */
--color-border-strong:#CEC8BD;  /* 강조 보더 (구분선) */
--color-border-focus: #F0A500;  /* 포커스 링 */

/* State */
--color-success:      #3D9A6B;
--color-success-light:#E8F5EE;
--color-error:        #D95555;
--color-error-light:  #FDEAEA;
--color-warning:      #F0A500;  /* mango 재사용 */
--color-warning-light:#FEF3DC;
```

### Category Colors (user-customizable, defaults)

```css
--cat-monetizing:        #8B5CF6;  --cat-monetizing-light: #F3EEFF;
--cat-health:            #3D9A6B;  --cat-health-light:     #E8F5EE;
--cat-mindfulness:       #3B82F6;  --cat-mindfulness-light:#EFF6FF;
--cat-self-development:  #F0A500;  --cat-self-dev-light:   #FEF3DC;
--cat-learning:          #EC4899;  --cat-learning-light:   #FDF2F8;
--cat-life-admin:        #6B7280;  --cat-life-admin-light: #F3F4F6;
--cat-personal:          #14B8A6;  --cat-personal-light:   #F0FDFA;
```

---

## Typography

**Font:** Pretendard (한글/영문 모두)
```css
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Scale

| Token        | Size | Weight | Line Height | 용도                  |
|--------------|------|--------|-------------|----------------------|
| `display`    | 32px | 700    | 1.25        | 온보딩, 대형 헤드라인  |
| `h1`         | 24px | 700    | 1.3         | 페이지 타이틀         |
| `h2`         | 20px | 600    | 1.35        | 섹션 헤드             |
| `h3`         | 17px | 600    | 1.4         | 카드 타이틀, 서브섹션  |
| `body`       | 15px | 400    | 1.6         | 본문, 채팅 메시지      |
| `body-strong`| 15px | 500    | 1.6         | 강조 본문             |
| `small`      | 13px | 400    | 1.55        | 보조 정보, 타임스탬프  |
| `small-strong`| 13px| 500    | 1.55        | 라벨, 배지 텍스트      |
| `caption`    | 12px | 400    | 1.5         | 힌트, 메타데이터       |
| `label`      | 13px | 600    | 1.0         | 버튼, 탭, 칩           |

---

## Spacing

4px 기반 배수 시스템.

```css
--space-1:   4px;
--space-2:   8px;
--space-3:  12px;
--space-4:  16px;
--space-5:  20px;
--space-6:  24px;
--space-8:  32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;
```

---

## Border Radius

```css
--radius-xs:   4px;   /* 인라인 요소, 작은 배지 */
--radius-sm:   8px;   /* 버튼, 칩, 작은 카드 */
--radius-md:  12px;   /* 카드, 인풋, 드롭다운 */
--radius-lg:  16px;   /* 패널, 모달 */
--radius-xl:  24px;   /* 바텀시트 */
--radius-full: 9999px; /* 필 버튼, 아바타, 카테고리 칩 */
```

---

## Shadows

```css
--shadow-xs: 0 1px 2px rgba(26,26,26,0.04);
--shadow-sm: 0 1px 4px rgba(26,26,26,0.06), 0 1px 2px rgba(26,26,26,0.04);
--shadow-md: 0 4px 12px rgba(26,26,26,0.08), 0 2px 4px rgba(26,26,26,0.04);
--shadow-lg: 0 8px 24px rgba(26,26,26,0.10), 0 4px 8px rgba(26,26,26,0.06);
--shadow-xl: 0 20px 60px rgba(26,26,26,0.12);
```

---

## Motion

```css
--duration-fast:   150ms;  /* 버튼 hover, 체크박스 */
--duration-normal: 200ms;  /* 탭 전환, 드롭다운 */
--duration-slow:   300ms;  /* 모달 진입, 슬라이드 */
--ease-default: ease;
--ease-out: ease-out;
```

원칙: 애니메이션은 있는 듯 없는 듯. 느리면 답답함.

---

## Layout

### Desktop (≥1024px) — Sidebar

```
+--[220px sidebar]--+----------[main content]-----------+
| 🟠 Mangopicker    |                                    |
|                   |  max-w: 800px (chat)               |
| 💬 Coach          |  max-w: 960px (report)             |
| 📅 Calendar       |  full-width (calendar)             |
| 📊 Report         |                                    |
| ─────────────     |                                    |
| ⚙️  Settings      |                                    |
| [User avatar]     |                                    |
+-------------------+------------------------------------+
```

- Sidebar bg: `--color-bg-elevated`
- Sidebar border-right: `1px solid --color-border`
- Nav item height: 40px, radius: `--radius-sm`, px: `--space-3`
- Active: bg `--color-accent-light`, text `--color-accent`, left border 2px accent
- Logo section height: 56px

### Tablet (768–1023px) — Collapsed Sidebar

- Sidebar width: 64px (아이콘만, 텍스트 없음)
- Hover → tooltip으로 라벨 표시

### Mobile (<768px) — Bottom Tab Bar

```
+------------------full width-------------------+
|                                               |
|              main content                     |
|                                               |
+-----------------------------------------------+
| 💬      📅      📊      ⚙️                    |
| Coach  Calendar Report Settings               |
+-----------------------------------------------+
```

- Tab bar height: 64px + safe area (env(safe-area-inset-bottom))
- Tab bar bg: `--color-bg-elevated`
- Tab bar border-top: `1px solid --color-border`
- Active: icon + label `--color-accent`, inactive: `--color-text-muted`
- Content padding: `--space-4` horizontal

---

## Components

### Button

```
Primary:    bg=accent    | text=#1A1A1A | hover=accent-hover  | h=40px | px=16px | radius=sm
Secondary:  bg=white     | text=text    | border=border       | hover=bg-hover
Ghost:      bg=none      | text=text-sub| hover=bg #F5F0E8
Destructive:bg=error-light| text=error  | border=1px error
Disabled:   opacity=0.4  | cursor=not-allowed
```

Sizes:
- `sm`: h=32px, px=12px, font=small-strong
- `md`: h=40px, px=16px, font=label ← 기본
- `lg`: h=48px, px=20px, font=label

Icon button: 정방형 (32/40/48px), icon만, radius=sm or full

### Input / Textarea

```
bg=white | border=1px --color-border | radius=md | px=space-3 | py=space-2
font=body | placeholder=text-muted

focus:
  border-color: --color-accent
  outline: 2px solid --color-accent (opacity 0.3)

error:
  border-color: --color-error
  below: caption text in --color-error

disabled:
  bg=--color-bg | opacity=0.6
```

Chat input (Coach 탭):
- Fixed bottom, full width, min-height=48px, auto-grow
- Send 버튼: icon-button accent, radius=full
- File attach: 왼쪽 아이콘
- Mobile: 키보드 올라올 때 함께 올라옴 (position=sticky)

### Chat Bubble (미니멀 스타일)

**AI (Mangopicker Coach):**
```
left-aligned | no background | text color=--color-text
Avatar: 32px circle, bg=--color-accent, mango icon in white
Message text: body (15px/400)
Timestamp: caption, --color-text-muted, margin-top=space-1
Max-width: 85%
```

**User:**
```
right-aligned | bg=--color-accent | text=#1A1A1A
radius: 16px 4px 16px 16px
padding: space-3 space-4
Max-width: 75%
```

**Chat layout:**
```
[Avatar] AI message text
         그리고 다음 줄 계속...
         timestamp

                              User message [no avatar]
                                               timestamp
```

**Inline task card** (AI가 대화 중 태스크 제안할 때):
```
bg=white | border=1px --color-border | radius=md | p=space-3
left accent: 3px solid [category-color]
타이틀 h3 | 카테고리 칩 + 시간 | [Add to calendar] 버튼
```

### Task Card

```
bg=white | border=1px --color-border | radius=md | p=space-3 space-4
left-border: 3px solid [category-color]
shadow: shadow-xs
hover: shadow-sm | bg=bg-hover (transition 150ms)

Layout:
  [checkbox] [title body-strong] [priority dot]
             [category chip] [time small] [due date small]

Checked state:
  title: line-through, text-muted
  opacity: 0.6
  transition: 200ms
```

Priority dots:
- 🔴 High: `--color-error`
- 🟡 Medium: `--color-warning`
- ⚪ Low: `--color-border-strong`

### Category Chip

```
bg=[cat-light] | text=[cat-color] | radius=full
px=space-2 (8px) | h=22px | font=caption/600
[dot 6px] [label]
```

### Goal Card

```
bg=white | border=1px --color-border | radius=lg | p=space-4 space-5
shadow: shadow-sm

Header: [category chip] [status badge]
Title: h2
Progress bar: h=6px | bg=--color-border | fill=[category-color] | radius=full
Metrics: [N tasks done] / [M total] — small text-sub
```

### Empty States

각 탭별 빈 화면 — "No items found" 금지. 따뜻하게.

| 탭 | 일러스트 | 헤드라인 | 서브텍스트 | CTA |
|----|---------|---------|-----------|-----|
| Coach (첫 방문) | 망고 + 채팅 아이콘 | "안녕하세요! 오늘 뭐 할까요?" | "할 일을 자유롭게 말해주세요." | — (input이 바로 보임) |
| Coach (히스토리 없음) | 달력 아이콘 | "아직 대화 기록이 없어요" | "코치에게 오늘 할 일을 던져보세요." | — |
| Calendar (이벤트 없음) | 빈 달력 + 망고 | "오늘 일정이 비어있어요" | "코치에서 할 일을 추가하면 자동으로 등록돼요." | Coach로 이동 버튼 |
| Report (데이터 없음) | 그래프 + 새싹 | "아직 기록이 없어요" | "3일만 써보면 패턴이 보이기 시작해요." | Coach로 이동 버튼 |
| Goals (없음) | 망고 + 별 | "목표를 설정해볼까요?" | "큰 꿈도, 작은 습관도 다 괜찮아요." | 목표 추가 버튼 |

### Interaction State Table

| 기능 | Loading | Empty | Error | Success | Partial |
|------|---------|-------|-------|---------|---------|
| 채팅 메시지 전송 | 점 3개 애니메이션 (AI 응답 대기) | — | "잠깐, 다시 시도해볼게요" + retry | 메시지 등장 | — |
| GCal 동기화 | 상단 thin progress bar (accent) | — | Toast: "캘린더 연결에 실패했어요" | Toast: "동기화 완료" | 일부 실패 시 명시 |
| Task 완료 | — | — | — | 체크 + 취소선 + 0.3s fade | — |
| 페이지 로드 | Skeleton (크림 → 약간 밝은 크림 shimmer) | 각 탭별 empty state | 전체 에러 화면 + refresh 버튼 | 콘텐츠 fade-in | — |
| 이미지 업로드 | 프로그레스 원형 | — | "업로드 실패. 다시 시도해주세요." | 미리보기 표시 | — |
| Report 생성 | Skeleton cards | 빈 화면 + CTA | "분석 중 오류가 발생했어요" | 데이터 fade-in | — |

Skeleton 스타일:
```css
background: linear-gradient(90deg, #F5F0E8 25%, #FDF8F0 50%, #F5F0E8 75%);
background-size: 200% 100%;
animation: shimmer 1.5s infinite;
```

### Modal / Sheet

Desktop:
```
centered overlay | bg=rgba(26,26,26,0.4) | backdrop-blur=4px
modal: bg=white | radius=lg | shadow=xl | max-w=480px | p=space-6
header: h2 + X 버튼 (right)
footer: [secondary btn] [primary btn] — right-aligned
```

Mobile:
```
Bottom sheet | radius=xl xl 0 0 | handle bar (40px×4px, #CEC8BD)
drag to dismiss 지원
```

### Toast / Notification

```
position: fixed bottom-right (desktop) | bottom-center (mobile)
bg=--color-text | text=white | radius=md | px=space-4 | py=space-3
shadow=lg | max-w=320px
auto-dismiss: 4000ms
types: default | success (left border accent) | error (left border error)
```

---

## Information Architecture

### 탭별 화면 계층

**💬 Coach (메인)**
```
[Chat history]
├── Morning Briefing (AI 자동 생성, 아침)
│   └── 인라인 태스크 카드들 (추가/수정 가능)
├── 자유 대화 (코칭, 질문, 태스크 수정)
└── Evening Recap (AI 자동 생성, 저녁)

[Fixed bottom input bar]
├── [📎 파일 첨부]
├── [텍스트 입력창]
└── [→ 전송]
```

**📅 Calendar**
```
[상단: 월/주 전환 토글] [오늘 버튼]
[캘린더 그리드 — GCal 연동]
├── 이벤트: 카테고리 색상 좌측 도트
└── 태스크: 망고 오렌지 배경
[하단 sheet: 날짜 탭 시 태스크 목록]
```

**📊 Report**
```
[상단: Weekly / Monthly / Yearly 탭]

Weekly:
├── 완료율 링 차트
├── 카테고리별 시간 바 차트
├── 하이라이트 카드 (잘한 것)
└── Coach의 주간 코멘트

Monthly:
├── 목표별 진행률 카드
├── 카테고리 균형 차트
└── 이번 달 회고 + 다음 달 포커스 제안

Yearly:
├── 연간 히트맵 (GitHub잔디 스타일, 망고 색상)
├── 카테고리별 누적 시간
└── 연간 하이라이트 + Coach 편지
```

**⚙️ Settings**
```
├── 프로필 (Google 계정 연결 상태)
├── Google Calendar 연동 (캘린더 선택, 색상 매핑)
├── 카테고리 관리 (추가/수정/삭제/색상)
├── 알림 (Morning Briefing 시각, Evening Recap 시각)
└── 로그아웃
```

---

## Accessibility

- **Contrast:** 모든 텍스트 WCAG AA 이상 (4.5:1 본문, 3:1 대형 텍스트)
  - `--color-text` on `--color-bg-card`: 18.8:1 ✅
  - `--color-text-sub` on white: 5.7:1 ✅
  - Accent `#F0A500` on white: 2.7:1 ⚠️ → accent 위에 텍스트 쓸 때 `--color-text` 사용 필수
- **Touch targets:** 모든 인터랙티브 요소 최소 44×44px
- **Focus ring:** `2px solid --color-accent`, offset `2px` — 키보드 내비게이션 필수
- **ARIA landmarks:** `<nav>`, `<main>`, `<aside>`, `role="log"` (chat)
- **Screen reader:** 카테고리 칩에 색상 의미 텍스트 병기 (`aria-label="Health 카테고리"`)
- **Keyboard nav:** Tab 순서 논리적, Escape로 모달 닫기, Enter/Space로 버튼

---

## User Journey — Emotional Arc

| Step | 사용자 행동 | 기대 감정 | 디자인이 지원하는 것 |
|------|-----------|----------|-------------------|
| 첫 방문 | 앱 진입 | 기대, 약간 낯섦 | "안녕하세요!" 환영 메시지, 바로 입력창 포커스 |
| 첫 대화 | 할 일 던지기 | 가벼움, 호기심 | 즉각적인 AI 응답, 구조화된 태스크 카드 등장 |
| GCal 등록 | 캘린더에 추가됨 | 신뢰, "오 된다" | 미니 토스트 "캘린더에 추가했어요 📅" |
| 하루 사용 | 체크, 미루기, 대화 | 통제감, 몰입 | 완료 애니메이션, 자연스러운 대화 흐름 |
| Evening Recap | AI가 하루 요약 | 뿌듯함 or 반성 | 따뜻한 코치 어조, 내일 제안 |
| 일주일 후 | Report 확인 | 놀라움, 패턴 발견 | 시각적 데이터, "이번 주 health 0분이에요 😅" |

---

## NOT in scope (이번 버전)

- 다크모드 (추후 v2)
- 팀/공유 기능 (싱글유저 멀티계정 지원만)
- 커스텀 테마 (색상 외)
- 오프라인 모드
- 위젯 (iOS/Android)
- 데스크탑 앱 (Electron 등)

---

## What already exists

- 디자인 doc: `~/.gstack/projects/mangopicker/hyunalee-unknown-design-20260319-145331.md`
- 코드: 없음 (greenfield)
- 컴포넌트: 없음 (신규 생성)
