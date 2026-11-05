"""Pack and deploy one verified Week 56 phase, preserving previous builds.

Run only after the phase build, rendered audit, and regression gates pass.
Archives contain the build, src and Next config; never secrets or public files.
"""
import argparse
import hashlib
import json
import subprocess
import tarfile
from datetime import datetime, timezone
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('phase', choices=['phase4', 'phase5', 'phase6', 'phase7', 'phase8', 'phase9', 'phase10', 'phase11', 'phase12'])
parser.add_argument('--pack-only', action='store_true')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
stamp = datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S')
tag = f'triveni-week56-{args.phase}-{stamp}'
out = root / 'docs/week56/releases'
out.mkdir(parents=True, exist_ok=True)
archive = out / f'{tag}.tar.gz'
build_id = (root / '.next/BUILD_ID').read_text().strip()
audit_path = root / f'docs/week56/{args.phase}-audit.json'
audit = json.loads(audit_path.read_text(encoding='utf-8'))
assert audit['buildId'] == build_id, 'Audit must match this build'
assert not audit['summary']['distanceFareMissing'], 'Distance fares must survive'
assert not audit['summary']['unknownSelectors'], 'Resolve unknown audit selectors before release'
assert audit['summary']['descriptionsOver165'] == 0, 'Do not ship descriptions over the display budget'
if args.phase in ['phase6', 'phase7', 'phase8', 'phase9', 'phase10', 'phase11', 'phase12']:
    technical = json.loads((root / f'docs/week56/technical-{args.phase}.json').read_text(encoding='utf-8'))
    assert technical['buildId'] == build_id
    assert not technical['summary']['issueCounts'], 'Technical crawl issues must be resolved before release'
    assert technical['summary']['duplicateTitles'] == 0
    assert technical['summary']['duplicateDescriptions'] == 0
    assert technical['summary']['pagesWithoutIncomingLinks'] == 0
    assert technical['summary']['redirectLinkTargets'] == 0
if args.phase in ['phase5', 'phase6', 'phase7', 'phase8', 'phase9', 'phase10', 'phase11', 'phase12']:
    mobile = json.loads((root / f'docs/week56/{args.phase}-mobile-check.json').read_text(encoding='utf-8'))
    assert mobile['buildId'] == build_id
    assert all(row['status'] == 200 and not row['errors'] and row['scrollWidth'] <= row['width'] + 1 for row in mobile['rows'])

def filter_entry(info):
    if info.name.startswith('.next/cache') or info.name == '.next/trace':
        return None
    return info

print(f'Packing {args.phase}, build {build_id}', flush=True)
with tarfile.open(archive, 'w:gz', compresslevel=3) as tar:
    for name in ['.next', 'src', 'next.config.mjs', 'package.json', 'package-lock.json',
                 'scripts/gen-route-manifest.mjs', 'scripts/gen-link-destinations.mjs']:
        tar.add(root / name, arcname=name, filter=filter_entry)
sha = hashlib.file_digest(archive.open('rb'), 'sha256').hexdigest()
record = dict(phase=args.phase, buildId=build_id, sha256=sha, archive=archive.name,
              bytes=archive.stat().st_size, status='packed', audit=audit_path.name)
receipt = out / f'{tag}.json'
receipt.write_text(json.dumps(record, indent=2), encoding='utf-8')
print(json.dumps(record), flush=True)
if args.pack_only:
    raise SystemExit(0)
key = root / 'LightsailDefaultKey-ap-south-1 (1).pem'
host = 'ubuntu@13.201.84.132'
bin_dir = Path('C:/Windows/System32/OpenSSH')
ssh = str(bin_dir / 'ssh.exe')
scp = str(bin_dir / 'scp.exe')
options = ['-i', str(key), '-o', 'BatchMode=yes', '-o', 'ConnectTimeout=20',
           '-o', 'ServerAliveInterval=15', '-o', 'ServerAliveCountMax=4']
remote = f'/tmp/{archive.name}'
subprocess.run([scp, *options, str(archive), f'{host}:{remote}'], check=True)
subprocess.run([scp, *options, str(root / 'scripts/deploy-week56.sh'), f'{host}:/tmp/deploy-week56.sh'], check=True)
# encoding pinned: the PM2 status table uses box-drawing characters that the
# Windows console codepage cannot decode, which silently dropped phase 7's log.
result = subprocess.run([ssh, *options, host, 'bash', '/tmp/deploy-week56.sh', remote, sha, args.phase],
                        capture_output=True, text=True, encoding='utf-8', errors='replace')
record.update(status='deployed' if result.returncode == 0 else 'failed',
              output=result.stdout, error=result.stderr)
receipt.write_text(json.dumps(record, indent=2), encoding='utf-8')
# The PM2 status table contains box-drawing and tick characters the Windows
# console cannot encode; printing it must never fail a completed release.
def safe(text):
    return str(text or '').encode('ascii', 'replace').decode('ascii')
print(safe(result.stdout), flush=True)
print(safe(result.stderr), flush=True)
raise SystemExit(result.returncode)
