# 🏰 비율의 왕국 — 수학 퀘스트

> 초등학교 6학년 **비와 비율** 단원 자기주도 학습 게임  
> 판타지 모험 스토리텔링 기반 · 개별 진행상황 저장

---

## 🎮 게임 소개

마법사가 되어 6개의 구역을 정복하며 **비와 비율**의 마법을 배워보세요!

| 구역 | 이름 | 학습 내용 |
|------|------|----------|
| 🌿 1 | 비의 마을 | 두 양의 비, 비 쓰기와 읽기 |
| 🌲 2 | 비율의 숲 | 비율의 뜻, 분수·소수 변환 |
| 🏔️ 3 | 비례의 산 | 비례식, 내항과 외항 |
| 🌊 4 | 백분율 호수 | 백분율(%), 변환 |
| 🐉 5 | 용의 동굴 | 할인율·득표율·농도 |
| 🏆 6 | 왕국 보스전 | 통합 복합 문제 |

---

## 🚀 GitHub Pages 배포 방법

### 1단계 — 저장소 생성

```bash
git init
git add .
git commit -m "초기 커밋: 비율의 왕국 게임"
```

### 2단계 — GitHub에 올리기

```bash
git remote add origin https://github.com/YOUR_USERNAME/ratio-kingdom.git
git branch -M main
git push -u origin main
```

### 3단계 — GitHub Pages 활성화

1. 저장소 → **Settings** → **Pages**
2. **Source**: `main` 브랜치 → `/ (root)` 선택
3. **Save** 클릭
4. 약 1분 후 `https://YOUR_USERNAME.github.io/ratio-kingdom` 에서 접속 가능

---

## 📁 파일 구조

```
ratio-kingdom/
├── index.html          # 메인 지도 페이지
├── css/
│   ├── main.css        # 메인 페이지 스타일
│   └── stage.css       # 퀘스트 페이지 스타일
├── js/
│   ├── data.js         # 게임 데이터 (문제, 스토리)
│   ├── progress.js     # 진행상황 관리 (localStorage)
│   ├── main.js         # 메인 페이지 로직
│   └── stage.js        # 퀘스트 엔진
├── stages/
│   ├── stage1.html     # 비의 마을
│   ├── stage2.html     # 비율의 숲
│   ├── stage3.html     # 비례의 산
│   ├── stage4.html     # 백분율 호수
│   ├── stage5.html     # 용의 동굴
│   └── stage6.html     # 왕국 보스전
└── README.md
```

---

## ✨ 주요 기능

- **개별 진행 저장**: `localStorage` 사용, 브라우저 재방문 시 이어하기
- **순차 잠금 해제**: 이전 구역 클리어 → 다음 구역 자동 해제
- **XP 시스템**: 정답 시 포인트 누적, 칭호 자동 승급
- **힌트 시스템**: 문제마다 힌트 버튼 제공
- **즉각 피드백**: 정답/오답 즉시 해설 표시
- **완전 정적 파일**: 서버 불필요, GitHub Pages 바로 배포 가능

---

## 🏫 교육과정 연계

6학년 수학 교육과정 「비와 비율」 단원 전체 커버

---

## 🛠️ 문제 추가/수정 방법

`js/data.js` 파일의 `STAGES` 배열에서 각 구역의 `quests` 배열을 수정하세요.

```javascript
{
  id: 'q1_4',            // 고유 ID
  story: '스토리 텍스트', // 문제 상황
  question: '문제',       // 질문
  options: ['①', '②', '③', '④'],  // 선택지
  answer: 0,             // 정답 인덱스 (0부터 시작)
  explain: '해설',        // 정답 해설
  hint: '힌트'           // 힌트 내용
}
```
