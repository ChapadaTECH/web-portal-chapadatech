#!/usr/bin/env bash
# Cria uma branch no padrão da ChapadaTECH a partir da main atualizada.
#
#   ./scripts/nova-branch.sh <tipo> "<descrição>"
#   ex.: ./scripts/nova-branch.sh feat "Tela de login"   →  feat/tela-de-login
#
# Tipos: feat (novidade) · fix (correção) · ci (automação) · doc (documentação) · teste (testes/experimentos)
set -euo pipefail

tipos="feat fix ci doc teste"
tipo="${1:-}"; shift || true
descricao="$*"
if [[ -z "$tipo" || -z "$descricao" || " $tipos " != *" $tipo "* ]]; then
  sed -n '2,7p' "$0" | sed 's/^# \{0,1\}//' >&2
  exit 1
fi

# minúsculas, sem acentos, só letras/números/hífens
slug=$(printf '%s' "$descricao" \
  | sed 'y/áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ/aaaaaeeeeiiiiooooouuuucnAAAAAEEEEIIIIOOOOOUUUUCN/' \
  | tr '[:upper:]' '[:lower:]' \
  | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//')
[[ -z "$slug" ]] && { echo "Descrição inválida: use letras ou números." >&2; exit 1; }
branch="$tipo/$slug"

# Liga o hook que valida o nome da branch no push (uma vez por clone)
[[ "$(git config --get core.hooksPath || true)" == ".githooks" ]] || git config core.hooksPath .githooks

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Você tem alterações não commitadas. Faça commit ou 'git stash' antes de criar a branch." >&2
  exit 1
fi
git fetch -q origin main
git switch --no-track -c "$branch" origin/main
echo
echo "✔ Branch $branch criada a partir da main. Quando terminar:"
echo "  git push -u origin $branch"
