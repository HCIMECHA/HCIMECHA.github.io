#!/usr/bin/env bash
# 새 프로젝트 페이지 만들기:  ./new-project.sh <id>       예) ./new-project.sh helptic
#  - projects/<id>.html 을 templates/project-page.html 에서 만듭니다 (이미 있으면 건드리지 않음)
#  - assets/projects/<id>/ 이미지 폴더를 만듭니다
#  - content.js 의 PROJECTS 에 붙여 넣을 항목은 templates/project-template.js 를 복사해서 id 만 바꾸면 됩니다
#  id 없이 실행하면 content.js 의 모든 프로젝트에 대해 빠진 페이지만 만듭니다.
set -euo pipefail
cd "$(dirname "$0")"
make_one() {
  local id="$1"
  if [[ ! "$id" =~ ^[a-z0-9-]+$ ]]; then echo "id 는 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다: $id" >&2; return 1; fi
  mkdir -p projects "assets/projects/$id"
  if [[ -e "projects/$id.html" ]]; then echo "있음   projects/$id.html"; return 0; fi
  sed "s/__ID__/$id/g" templates/project-page.html > "projects/$id.html"
  echo "만듦   projects/$id.html"
  grep -q "id: \"$id\"" content.js || echo "  → content.js 의 PROJECTS 에 id: \"$id\" 항목을 추가하세요 (templates/project-template.js)"
}
if [[ $# -ge 1 ]]; then make_one "$1"
else
  grep -oE '^\s*\{ id: "[a-z0-9-]+",' content.js | sed -E 's/.*id: "([^"]+)".*/\1/' | while read -r id; do make_one "$id"; done
fi
