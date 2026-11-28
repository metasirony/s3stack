"""Подготовить папку бота с шаблонами памяти и инструкций."""

import argparse
import json
import re
from pathlib import Path


ASSETS = Path(__file__).resolve().parents[1] / "assets"
WINDOWS_RESERVED = {"con", "prn", "aux", "nul"} | {
    f"{prefix}{number}" for prefix in ("com", "lpt") for number in range(10)
}


def prepare_bot(slug: str, root: Path) -> Path:
    if (
        len(slug) > 48
        or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug)
        or slug in WINDOWS_RESERVED
    ):
        raise ValueError("Используй до 48 строчных латинских букв, цифр и дефисов.")

    templates = {
        "memory.md": (ASSETS / "memory.md").read_bytes(),
        "AGENTS.draft.md": (ASSETS / "AGENTS.md").read_bytes(),
    }
    root = root.expanduser().resolve()
    root.mkdir(parents=True, exist_ok=True)
    folder = root / slug
    try:
        folder.mkdir()
    except FileExistsError as error:
        raise ValueError(f"Папка уже существует: {folder}") from error

    for filename, contents in templates.items():
        with (folder / filename).open("xb") as target:
            target.write(contents)
    return folder


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug", help="имя папки бота")
    parser.add_argument(
        "--bots-root", type=Path, default=Path.home() / "bots",
        help="корневая папка ботов, по умолчанию ~/bots",
    )
    args = parser.parse_args()
    try:
        folder = prepare_bot(args.slug, args.bots_root)
    except (OSError, ValueError) as error:
        parser.exit(1, f"Не удалось подготовить папку: {error}\n")
    print(json.dumps({"workspaceRoot": str(folder)}))


if __name__ == "__main__":
    main()
