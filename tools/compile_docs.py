"""Compile the single explanatory note with XeLaTeX."""
import pathlib
import shutil
import subprocess
import sys
root = pathlib.Path(__file__).resolve().parents[1]
compiler = shutil.which('xelatex')
if compiler is None:
    print('XeLaTeX not found. Install TeX Live or MiKTeX.', file=sys.stderr)
    sys.exit(1)
for _ in range(2):
    result = subprocess.run([compiler, '-interaction=nonstopmode', '-halt-on-error', '-output-directory=' + str(root / 'docs'), str(root / 'docs/Explanatory_Note.tex')], cwd=root)
    if result.returncode:
        sys.exit(result.returncode)
