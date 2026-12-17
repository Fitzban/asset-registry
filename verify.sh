#!/usr/bin/env bash
# The single gate: the agent, the architect and CI run exactly this.
set -u
cd "$(dirname "$0")"

step() {
  name=$1; shift
  echo "== $name"
  if ! "$@"; then
    echo "VERIFY: FAIL ($name)"
    exit 1
  fi
}

step format dotnet format AssetRegistry.slnx --verify-no-changes
step build  dotnet build AssetRegistry.slnx -warnaserror -nologo -v q
step test   dotnet test AssetRegistry.slnx --no-build -nologo -v q --logger "console;verbosity=minimal"

echo "VERIFY: PASS"
