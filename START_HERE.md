# 🎯 초간단 배포 가이드 (코딩 몰라도 OK!)

## 방법 선택

---

## 🚀 **방법 1: GitHub + Vercel** (추천! 자동 업데이트)

### 준비물:
- GitHub 계정
- Vercel 계정
- 오디오 파일

### 단계:
1. **GitHub Desktop 다운로드** → https://desktop.github.com
2. **프로젝트 폴더를 GitHub에 업로드**
3. **Vercel.com 접속** → "Continue with GitHub"
4. **프로젝트 Import** → Deploy 클릭
5. **완료!**

📖 상세 가이드: `VERCEL_DEPLOY.md` 참고

---

## ⚡ **방법 2: Vercel CLI** (개발자용)

```bash
# 1. Vercel CLI 설치
npm install -g vercel

# 2. 프로젝트 폴더로 이동
cd fire-extinguisher-vite

# 3. 오디오 파일 추가
# public/audio/dry-chemical.m4a 파일 넣기

# 4. 배포
vercel

# 로그인 → 질문에 전부 Enter → 배포 완료!
```

---

## 🌐 **방법 3: Cloudflare Pages** (회사 서버 이용)

회사 Cloudflare 계정이 있다면:

```bash
# 1. 빌드
npm install
npm run build

# 2. Cloudflare Pages 업로드
# dist/ 폴더 내용물을 드래그앤드롭
```

---

## 📊 **비교**

| 방법 | 난이도 | 자동배포 | 속도 | 추천 |
|------|--------|----------|------|------|
| GitHub + Vercel | ⭐ 쉬움 | ✅ | 🚀 빠름 | ⭐⭐⭐ |
| Vercel CLI | ⭐⭐ 보통 | ✅ | 🚀 빠름 | ⭐⭐ |
| Cloudflare | ⭐⭐⭐ 어려움 | ❌ | 🚀 빠름 | ⭐ |

---

## 🎯 **결론**

**처음 사용자**: → **방법 1** (GitHub Desktop + Vercel)
**개발자**: → **방법 2** (Vercel CLI)
**회사 시스템**: → **방법 3** (Cloudflare)

---

## ❓ **FAQ**

**Q: 무료인가요?**
A: 네! GitHub, Vercel 모두 무료입니다.

**Q: 코딩 몰라도 되나요?**
A: 네! 방법 1은 드래그앤드롭만 하면 됩니다.

**Q: 나중에 수정하려면?**
A: GitHub Desktop에서 파일 수정 → Commit → Push
   → Vercel이 자동으로 재배포!

**Q: 회사/집 둘 다 접속 가능한가요?**
A: 네! URL만 알면 어디서든 접속 가능합니다.

---

## 📞 **지금 시작하세요!**

1. `VERCEL_DEPLOY.md` 열기
2. 단계별로 따라하기
3. 5분 후 배포 완료! 🎉
