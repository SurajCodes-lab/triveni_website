"""Copy Week 56 artifacts and implemented source into the requested handoff.

Copies only; never removes or overwrites the original plan documents.
"""
import shutil
import subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
target = Path(r'D:\Desktop\triveni_next\2.0\week56')
assert target.is_dir()
git = r'C:\Program Files\Git\cmd\git.exe'

def git_output(*args):
    return subprocess.check_output([git, '-c', 'core.quotepath=false', '-c', 'core.safecrlf=false', '-c', 'core.autocrlf=false', *args], cwd=root)

snapshot = target / 'implementation/source-snapshot'
files = set(git_output('diff', '--name-only', 'a1d5beb', '--', 'src', 'next.config.mjs', 'package.json', 'package-lock.json').decode().splitlines())
files.update(git_output('ls-files', '--others', '--exclude-standard', '--', 'src').decode().splitlines())
for rel in files:
    source = root / rel
    if source.is_file():
        dest = snapshot / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, dest)
for rel in ['src/generated/link-destinations.json', 'src/lib/seo/internal-link-destination.js', 'src/components/ui/CanonicalLink.jsx',
            'src/components/content/ContextualResources.jsx', 'src/components/content/GuidedTourPlanning.jsx',
            'src/components/content/YatraPlanningNotes.jsx', 'src/components/blog/BlogOpeningAnswer.jsx',
            'src/lib/content/blog-opening-answer.js', 'src/lib/content/week56-blog-answers.js',
            'src/utilis/week56YatraPlanning.js', 'src/utilis/week56GuidedTourNotes.js',
            'src/utilis/week56RootAnswers.js', 'src/utilis/week56TemplateAnswers.js',
            'src/components/content/RootPageAnswer.jsx']:
    if (root / rel).is_file():
        dest = snapshot / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(root / rel, dest)
tools_dir = target / 'implementation/tooling'
tools_dir.mkdir(parents=True, exist_ok=True)
for pattern in ['week56-*', 'deploy-week56.sh', 'gen-link-destinations.mjs']:
    for source in (root / 'scripts').glob(pattern):
        if source.is_file():
            shutil.copy2(source, tools_dir / source.name)
artifact_dir = target / 'implementation/records'
shutil.copytree(root / 'docs/week56', artifact_dir, dirs_exist_ok=True)
for document in (root / 'docs/week56').glob('*.md'):
    shutil.copy2(document, target / document.name)
(target / 'implementation/week56-changes.patch').write_bytes(git_output('diff', 'a1d5beb', '--', 'src', 'next.config.mjs'))
print(f'Synced {len(files)} source paths, tooling, validation and release records to {target}')
