# Git 히스토리에서 민감정보 제거 가이드

## ⚠️ 중요: 실제 토큰이 Git 히스토리에 노출됨

현재 커밋에 실제 JWT 토큰과 개인정보가 포함되어 있습니다. 다음 방법 중 하나를 선택하여 처리하세요:

## 방법 1: 커밋 수정 (아직 push하지 않은 경우)

```bash
# 마지막 커밋 수정
git add .
git commit --amend -m "feat: 마이페이지 인증 시스템 구현 (민감정보 제거)"

# 여러 커밋을 수정해야 하는 경우
git rebase -i HEAD~n  # n은 수정할 커밋 수
```

## 방법 2: 새로운 브랜치 생성 (권장)

```bash
# 현재 상태를 새 브랜치로 백업
git branch backup-branch

# 민감정보가 없는 시점으로 되돌리기
git reset --hard <안전한_커밋_해시>

# 변경사항을 다시 적용 (민감정보 제외)
git cherry-pick <필요한_커밋들>
```

## 방법 3: 토큰 무효화 및 재발급

가장 안전한 방법은:

1. 현재 JWT 토큰을 무효화 (로그아웃)
2. 새로운 토큰으로 테스트 환경 설정
3. `.env.test.local`에만 새 토큰 저장

## 방법 4: Git History 완전 정리 (극단적인 경우)

```bash
# BFG Repo-Cleaner 사용
java -jar bfg.jar --delete-files "*.spec.ts" --no-blob-protection .
git reflog expire --expire=now --all && git gc --prune=now --aggressive
```

## 권장사항

1. **즉시 토큰 무효화**: 현재 노출된 토큰을 로그아웃으로 무효화
2. **테스트용 계정 생성**: 별도의 테스트 전용 계정 사용
3. **환경변수 활용**: `.env.test.local` 파일로 민감정보 관리
4. **Git hooks 설정**: 민감정보 커밋 방지를 위한 pre-commit hook 설정
