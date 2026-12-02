---
description: '새 작업 시작: main 최신화(pull) 후 main에서 신규 브랜치를 생성하고 전환합니다'
argument-hint: '<브랜치명> (예: feature/task-008)'
allowed-tools:
  [
    'Bash(git status:*)',
    'Bash(git branch:*)',
    'Bash(git checkout:*)',
    'Bash(git switch:*)',
    'Bash(git fetch:*)',
    'Bash(git pull:*)',
    'Bash(git rev-parse:*)',
    'Bash(git ls-remote:*)',
    'Bash(git log:*)',
  ]
---

# Claude 명령어: New Task

새로운 작업을 시작할 때 `main`을 최신 상태로 맞춘 뒤, `main`에서 신규 브랜치를 만들고 해당 브랜치로 전환합니다.

## 사용법

```
/git:new-task <브랜치명>
```

- 브랜치명: `$ARGUMENTS`
- 브랜치명이 비어 있으면 사용자에게 브랜치명을 묻고 진행합니다.

## 프로세스 (순서대로 실행)

### 1. 입력 검증

- `$ARGUMENTS`가 비어 있으면 브랜치명을 질문하고 응답을 받은 뒤 진행합니다.
- 브랜치명은 `feature/`, `fix/`, `hotfix/`, `docs/`, `chore/`, `refactor/`, `test/` 중 하나의 프리픽스를 권장합니다. 프리픽스가 없으면 사용자에게 확인합니다.
- 공백, 대문자 등 규칙에 어긋나면 수정안을 제시하고 확인을 받습니다.

### 2. 작업 트리 상태 확인

- `git status --porcelain`로 추적 중인 파일의 미커밋 변경사항을 확인합니다.
- 미커밋 변경사항(staged/unstaged)이 있으면 **즉시 중단**하고 사용자에게 커밋 또는 stash 여부를 묻습니다. 임의로 stash하거나 버리지 않습니다.
- 추적되지 않는 파일(`??`)만 있으면 전환에 영향이 없으므로 계속 진행합니다.

### 3. 이미 존재하는 브랜치 확인

- `git rev-parse --verify --quiet <브랜치명>`(로컬) 및 `git ls-remote --heads origin <브랜치명>`(원격)으로 중복 여부를 확인합니다.
- 이미 존재하면 새로 만들지 않고 중단하여 사용자에게 알립니다.

### 4. main 전환 및 최신화

```
git checkout main
git fetch origin main
git pull --ff-only origin main
```

- `--ff-only`를 사용해 로컬 `main`에 예상치 못한 병합 커밋이 생기지 않도록 합니다.
- pull이 실패하면(충돌, 분기된 히스토리 등) 중단하고 원인을 보고합니다. 강제 리셋은 하지 않습니다.

### 5. 신규 브랜치 생성 및 전환

```
git switch -c <브랜치명>
```

- 반드시 최신화된 `main`에서 분기합니다.

### 6. 결과 확인

```
git status
git branch --show-current
git log -1 --oneline
```

- 현재 브랜치명, 분기 기준 커밋(main의 HEAD)을 출력합니다.

## 출력 예시

```
✅ main 최신화 완료 (origin/main, fast-forward)
✅ 신규 브랜치 생성: feature/task-008
📍 현재 브랜치: feature/task-008
📌 기준 커밋: 93fe3c2 📝 docs: Task 005~007 완료 상태 반영 (Phase 2 완료)
```

## 주의사항

- 이 커맨드는 원격에 push하지 않습니다. push와 PR은 `/git:pr`을 사용합니다.
- 커밋 메시지와 설명은 한국어로 작성합니다.
- **커밋에 Claude 서명 절대 추가하지 않음**
