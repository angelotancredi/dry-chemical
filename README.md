# 🧯 분말소화장치 작업자 교육 시스템

Vite + React로 구축된 모던 웹 애플리케이션

---

## 🚀 빠른 시작

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

### 3. 프로덕션 빌드
```bash
npm run build
```

빌드 결과물은 `dist/` 폴더에 생성됩니다.

---

## 📦 Cloudflare Pages 배포

### 방법 1: 직접 업로드 (가장 쉬움)

1. **빌드 실행**
   ```bash
   npm run build
   ```

2. **Cloudflare Pages 접속**
   - https://dash.cloudflare.com/pages
   - 프로젝트 선택 또는 생성

3. **dist 폴더 업로드**
   - "Upload assets" 클릭
   - `dist/` 폴더 **안의 내용물** 드래그앤드롭
   - (폴더 자체가 아닌 내용물만!)

4. **배포 완료!**
   - 자동으로 URL 생성
   - 예: https://your-project.pages.dev

---

### 방법 2: Git 연동 (자동 배포)

1. **GitHub 저장소 생성**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin [your-repo-url]
   git push -u origin main
   ```

2. **Cloudflare Pages 연결**
   - Pages → "Connect to Git"
   - 저장소 선택
   - 빌드 설정:
     - Build command: `npm run build`
     - Build output: `dist`
     - Root directory: `/`

3. **자동 배포**
   - Git push 할 때마다 자동 빌드 & 배포

---

## ✨ 주요 기능

### 1. 산업용 압력 게이지
- ✅ 드래그로 값 조절 가능
- ✅ Pointer Events 기반 (터치/마우스 지원)
- ✅ `touch-action: none` 적용 (스크롤 방지)
- ✅ 부드러운 애니메이션 (requestAnimationFrame)
- ✅ 색상 규칙:
  - 정상: 녹색 (#22C55E)
  - 위험: 빨간색 (#EF4444)

### 2. 오디오 플레이어
- ✅ 하단 고정
- ✅ 재생/일시정지
- ✅ 진행바 클릭으로 이동
- ✅ 시간 표시

### 3. 반응형 디자인
- ✅ 모바일 최적화
- ✅ Tailwind CSS
- ✅ 다크 모드 게이지

---

## 📁 프로젝트 구조

```
fire-extinguisher-vite/
├── src/
│   ├── App.jsx           # 메인 컴포넌트
│   ├── main.jsx          # 진입점
│   └── index.css         # Tailwind CSS
├── public/               # 정적 파일
├── dist/                 # 빌드 결과물 (생성됨)
├── index.html            # HTML 템플릿
├── vite.config.js        # Vite 설정
├── tailwind.config.js    # Tailwind 설정
├── postcss.config.js     # PostCSS 설정
└── package.json          # 의존성
```

---

## 🔧 기술 스택

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Deployment**: Cloudflare Pages

---

## 💡 개발 노트

### Babel 문제 해결
이전 버전은 브라우저 인라인 Babel을 사용해서 오류가 발생했습니다:
```
Uncaught SyntaxError: /!n!ine Babel script: Unexpected token
```

**해결**: Vite로 마이그레이션하여 빌드 타임에 변환

### 게이지 드래그 구현
- **Pointer Events** 사용 (touch + mouse 통합)
- `touch-action: none` CSS로 스크롤 차단
- `setPointerCapture`로 드래그 중 포커스 유지
- `requestAnimationFrame`으로 부드러운 애니메이션

---

## 🐛 문제 해결

### 1. 빌드 오류
```bash
npm install  # 의존성 재설치
rm -rf node_modules package-lock.json
npm install
```

### 2. Tailwind가 적용 안 됨
- `tailwind.config.js`에서 content 경로 확인
- `postcss.config.js` 존재 확인
- `npm run build` 다시 실행

### 3. 배포 후 흰 화면
- 브라우저 콘솔 확인
- `vite.config.js`에서 `base: './'` 확인
- 경로가 절대경로(/로 시작)가 아닌지 확인

---

## 📞 긴급 연락

(주)녹산: 031-434-6366

---

## 📝 라이선스

MIT License
