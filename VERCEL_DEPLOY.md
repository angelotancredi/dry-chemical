# 🏠 집에서 Vercel로 배포하기

## 🎯 **가장 쉬운 방법 - 3단계**

---

## 1️⃣ **GitHub에 업로드**

### A. GitHub Desktop 사용 (제일 쉬움) ⭐

1. **GitHub Desktop 다운로드**
   - https://desktop.github.com
   - 설치 후 GitHub 계정으로 로그인

2. **프로젝트 추가**
   - File → Add Local Repository
   - `fire-extinguisher-vite` 폴더 선택
   - "Create Repository" 클릭

3. **커밋 & 푸시**
   - 왼쪽 하단: "Initial commit" 입력
   - "Commit to main" 클릭
   - "Publish repository" 클릭
   - ✅ Public 선택
   - "Publish Repository" 클릭

---

### B. 브라우저로 직접 업로드

1. **GitHub.com 접속**
   - https://github.com/new
   - Repository name: `fire-extinguisher`
   - Public 선택
   - "Create repository" 클릭

2. **파일 업로드**
   - "uploading an existing file" 클릭
   - 프로젝트 **폴더 안의 모든 파일** 드래그앤드롭
   - "Commit changes" 클릭

⚠️ **주의**: 폴더 자체가 아닌 **폴더 안의 파일들**을 업로드하세요!

---

## 2️⃣ **오디오 파일 추가** 🎵

### GitHub에서:
1. `public/audio/` 폴더로 이동
2. "Add file" → "Upload files"
3. `dry-chemical.m4a` 드래그앤드롭
4. "Commit changes"

---

## 3️⃣ **Vercel 배포** 🚀

### A. 계정 생성
1. https://vercel.com/signup
2. **"Continue with GitHub"** 클릭
3. GitHub 계정으로 로그인

### B. 프로젝트 배포
1. Vercel 대시보드에서 **"Add New..."** → **"Project"**
2. GitHub 저장소 목록에서 **`fire-extinguisher`** 찾기
3. **"Import"** 클릭
4. **설정 확인** (자동으로 감지됨):
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   ```
5. **"Deploy"** 클릭

⏱️ **2-3분 대기...**

✅ **배포 완료!**

---

## 🎉 **완료!**

### 배포 URL:
```
https://fire-extinguisher-xxxxx.vercel.app
```

### 기능:
- ✅ 자동 HTTPS
- ✅ 전세계 CDN
- ✅ Git push 시 자동 재배포
- ✅ 무료!

---

## 📱 **사용 방법**

### 홈 화면에 추가 (모바일):

**iPhone:**
1. Safari에서 사이트 열기
2. 공유 버튼 → "홈 화면에 추가"

**Android:**
1. Chrome에서 사이트 열기
2. 메뉴 → "홈 화면에 추가"

---

## 🔄 **업데이트 방법**

파일 수정 후:

**GitHub Desktop:**
1. 수정 사항 커밋
2. "Push origin" 클릭

**→ Vercel이 자동으로 재배포!**

---

## 🐛 **문제 해결**

### 빌드 실패
→ Vercel 대시보드 → Deployments → 로그 확인

### 오디오 재생 안 됨
→ `public/audio/dry-chemical.m4a` 파일이 있는지 확인

### 404 오류
→ Vercel 설정 → Settings → "Output Directory"가 `dist`인지 확인

---

## 💡 **Tip**

### 커스텀 도메인 연결 (선택)
1. Vercel 프로젝트 → Settings → Domains
2. 도메인 추가
3. DNS 설정

---

## 📞 **완료 체크리스트**

- [ ] GitHub 저장소 생성
- [ ] 오디오 파일 업로드
- [ ] Vercel 배포
- [ ] 배포 URL 확인
- [ ] 모바일에서 테스트
- [ ] 홈 화면에 추가

---

**이제 회사에서도, 집에서도 사용 가능합니다!** 🎊
