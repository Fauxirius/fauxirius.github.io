import json
import sys
from pathlib import Path

from advisor.policy import assess


def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python3 -m advisor.run <case.json>")
    case = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    print(json.dumps(assess(case), indent=2))


if __name__ == "__main__":
    main()

