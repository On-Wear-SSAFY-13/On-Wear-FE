# 개발 환경 설정 가이드

팀원들이 프로젝트에 참여할 때 일관된 개발 환경을 구축하기 위한 단계별 가이드입니다.

## 📋 체크리스트

개발 환경 설정을 완료하려면 다음 항목들을 확인하세요:

- [ ] Node.js 설치 및 버전 확인
- [ ] 프로젝트 클론 및 의존성 설치
- [ ] IDE/에디터 설정
- [ ] ESLint 및 Prettier 동작 확인
- [ ] Git Hooks 설정 확인

## 🛠️ 필수 소프트웨어

### 1. Node.js 설치

**권장 버전**: Node.js 18.x 이상

```bash
# 버전 확인
node --version
npm --version

# Node.js가 없다면 https://nodejs.org에서 다운로드
```

### 2. Git 설정

```bash
# 사용자 정보 설정
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 줄바꿈 문자 설정 (중요!)
git config --global core.autocrlf false
git config --global core.eol lf
```

## 📁 프로젝트 설정

### 1. 프로젝트 클론

```bash
# 프로젝트 클론
git clone [프로젝트-URL]
cd frontend

# 브랜치 확인
git branch -a
```

### 2. 의존성 설치

```bash
# 의존성 설치
npm install

# 설치 확인
npm list --depth=0
```

### 3. 개발 서버 실행 테스트

```bash
# 개발 서버 시작
npm run dev

# 브라우저에서 http://localhost:5173 접속 확인
```

## 🔧 IDE/에디터 설정

### VS Code (권장)

#### 필수 확장프로그램 설치

```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "bradlc.vscode-tailwindcss",
    "formulahendry.auto-rename-tag",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

#### VS Code 설정 파일 생성

프로젝트 루트에 `.vscode/settings.json` 파일을 생성하고 다음 내용을 추가:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "prettier.configPath": "./.prettierrc",
  "prettier.requireConfig": true,
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "typescript",
    "typescriptreact",
    "json",
    "markdown"
  ],
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true
}
```

#### 확장프로그램 설치 방법

1. VS Code 실행
2. `Ctrl+Shift+X` (Extensions)
3. 다음 확장프로그램 검색 후 설치:
   - **Prettier - Code formatter**
   - **ESLint**
   - **Auto Rename Tag**
   - **TypeScript Hero**

### WebStorm

#### Prettier 설정

1. `File` → `Settings` → `Languages & Frameworks` → `JavaScript` → `Prettier`
2. `Prettier package` 경로: `[프로젝트]/node_modules/prettier`
3. `Run for files`: `{**/*,*}.{js,ts,jsx,tsx,css,json,md}`
4. `On 'Reformat Code' action` 체크
5. `On save` 체크

#### ESLint 설정

1. `File` → `Settings` → `Languages & Frameworks` → `JavaScript` → `Code Quality Tools` → `ESLint`
2. `Automatic ESLint configuration` 선택
3. `Run eslint --fix on save` 체크

### 기타 에디터

#### Sublime Text

- **Package Control** 설치
- **SublimeLinter**, **SublimeLinter-eslint**, **JsPrettier** 패키지 설치

#### Atom

- **linter**, **linter-eslint**, **prettier-atom** 패키지 설치

## ✅ 설정 확인

### 1. ESLint 동작 확인

```bash
# ESLint 검사 실행
npm run lint

# 자동 수정 테스트
npm run lint:fix

# 성공 메시지 확인
```

### 2. Prettier 동작 확인

```bash
# 포맷팅 검사
npm run format:check

# 포맷팅 적용
npm run format

# 변경사항 확인
git status
```

### 3. Git Hooks 확인

```bash
# 테스트 파일 생성
echo "const test = 'hello'" > test.js
git add test.js

# 커밋 시 자동 포맷팅 확인
git commit -m "test commit"

# 파일 정리
rm test.js
```

### 4. 통합 테스트

**테스트 파일 생성**: `src/test-setup.tsx`

```tsx
// 일부러 포맷팅이 잘못된 코드
import React from 'react'

const TestComponent = () => {
  const message = 'Hello World'
  return <div>{message}</div>
}

export default TestComponent
```

**확인 순서**:

1. 파일 저장 → 자동 포맷팅 적용 확인
2. `npm run lint` → 검사 통과 확인
3. 파일 삭제: `rm src/test-setup.tsx`

## 🚨 문제 해결

### Node.js 버전 문제

```bash
# 현재 버전 확인
node --version

# 18.x 미만인 경우 업그레이드 필요
# nvm 사용 (권장)
nvm install 18
nvm use 18
```

### 권한 문제 (macOS/Linux)

```bash
# npm 글로벌 패키지 권한 설정
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### Windows 줄바꿈 문제

```bash
# Git 설정으로 해결
git config --global core.autocrlf false
git config --global core.eol lf

# 기존 파일 다시 체크아웃
git rm --cached -r .
git reset --hard
```

### ESLint 확장프로그램 오류

1. VS Code 재시작
2. `Ctrl+Shift+P` → "ESLint: Restart ESLint Server"
3. Output 패널에서 ESLint 로그 확인

### Prettier 포맷팅 안됨

1. `.prettierrc` 파일 존재 확인
2. VS Code 설정에서 Default Formatter 확인
3. `Prettier: Reload Configuration` 실행

## 📚 추가 도구 (선택사항)

### Chrome 확장프로그램

- **React Developer Tools**
- **Redux DevTools**

### Terminal 도구

```bash
# 더 나은 git 로그
git config --global alias.lg "log --oneline --decorate --all --graph"

# 더 나은 git 상태
git config --global alias.s "status --short"
```

### 유용한 npm 스크립트 추가

`package.json`에 추가할 수 있는 유용한 스크립트들:

```json
{
  "scripts": {
    "clean": "rm -rf node_modules dist .eslintcache",
    "clean:install": "npm run clean && npm install",
    "check": "npm run lint && npm run format:check",
    "fix": "npm run lint:fix && npm run format"
  }
}
```

## 🎯 다음 단계

설정이 완료되면:

1. **코드 스타일 가이드** 숙지: `docs/code-style.md`
2. **ESLint 가이드** 확인: `docs/eslint-guide.md`
3. **Prettier 가이드** 확인: `docs/prettier-guide.md`
4. **프로젝트 구조** 파악: `README.md`
5. **개발 시작** 🚀

## 📞 도움말

문제가 발생하면:

1. 이 가이드의 문제 해결 섹션 확인
2. 팀 슬랙 채널에 질문
3. Issue 생성 (설정 관련 문제)

**중요**: 개발을 시작하기 전에 반드시 모든 체크리스트 항목이 완료되었는지 확인하세요!
