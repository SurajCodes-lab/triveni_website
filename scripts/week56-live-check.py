"""Post-deployment public HTTP and static-asset verification."""
import argparse
import html
import json
import re
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('phase')
parser.add_argument('--build-id')
args = parser.parse_args()
base = 'https://www.trivenicabs.in'
build_id = args.build_id or Path('.next/BUILD_ID').read_text().strip()
paths = ['/', '/llms.txt', '/distance/delhi-to-agra', '/distance/lucknow-to-ayodhya',
         '/toll-cost/delhi-to-haridwar', '/toll-cost/delhi-to-dehradun',
         '/trip-cost/agra-to-delhi', '/tempo-traveller/mathura-to-vrindavan',
         '/force-urbania/delhi-to-udaipur-mount-abu-chittorgarh',
         '/images/sightseeing/Agra/Taj_mahal.jpg', f'/_next/static/{build_id}/_buildManifest.js']

def fetch(path):
    request = urllib.request.Request(base + path, headers={'User-Agent': 'Triveni-Week56-ReleaseCheck/1.0'})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read()
        return path, response.status, data.decode('utf-8', errors='replace')

results = list(ThreadPoolExecutor(max_workers=3).map(fetch, paths))
checks = []
assets = set()
for path, status, body in results:
    assert status == 200, (path, status)
    title = html.unescape((re.search(r'<title>(.*?)</title>', body, re.S) or ['', ''])[1])
    description = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', body) or ['', ''])[1])
    if description:
        assert len(description) <= 155, (path, len(description))
    if title:
        assert len(title) <= 60, (path, len(title))
    if path.startswith('/distance/'):
        assert re.search(r'(?:sedan|cab|fare).*?₹', description, re.I), (path, description)
    if path.startswith('/toll-cost/'):
        assert 'estimate' in body.lower(), path
    if path == '/':
        assets.update(re.findall(r'(?:src|href)="(/_next/static/[^"?]+\.(?:js|css))', body))
    checks.append(dict(path=path, status=status, title=title, description=description))
for path, status, _ in ThreadPoolExecutor(max_workers=3).map(fetch, sorted(assets)):
    assert status == 200, (path, status)
result = dict(phase=args.phase, buildId=build_id, status='passed', pages=checks,
              staticAssetsChecked=len(assets), staticAssets=sorted(assets))
Path(f'docs/week56/{args.phase}-live-check.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'PASS: {len(checks)} public endpoints, {len(assets)} homepage JS/CSS assets, build {build_id}.')
