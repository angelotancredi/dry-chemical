# 🚀 빠른 배포 가이드

## 📦 준비물
- Node.js 18+ 설치
- 터미널/명령 프롬프트

---

## ⚡ 3단계 배포

### 1️⃣ 프로젝트 압축 해제
```bash
tar -xzf fire-extinguisher-vite.tar.gz
cd fire-extinguisher-vite
```

### 2️⃣ 빌드
```bash
npm install
npm run build
```

### 3️⃣ Cloudflare Pages 업로드
1. https://dash.cloudflare.com/pages 접속
2. 프로젝트 선택 (또는 "Create a project")
3. "Upload assets" 클릭
4. `dist/` 폴더 **안의 파일들** 드래그앤드롭
   ```
   dist/
   ├── index.html         ← 이것들을
   ├── assets/            ← 드래그
   ├── icons/             ← 드롭
   ├── manifest.json      ← 하세요
   └── vite.svg
   ```
5. "Save and Deploy" 클릭

✅ **완료!** 1-2분 후 배포 완료

---

## 🔗 배포 URL
배포 후 자동 생성됩니다:
- 예: `https://fire-extinguisher-abc123.pages.dev`

---

## 🐛 문제 해결

### "npm: command not found"
→ Node.js를 설치하세요: https://nodejs.org

### 빌드 오류
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 배포 후 흰 화면
1. F12 → Console 탭 확인
2. dist/ 폴더 **내용물**만 업로드했는지 확인
3. 폴더 자체를 업로드하면 안 됩니다!

---

## 📞 지원
문제가 있으면 README.md를 참조하세요!
