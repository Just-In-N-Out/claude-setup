#!/usr/bin/env python3
"""stdin -> stdout: replace every IPv6 address (full and :: compressed) with <IPv6>; leaves hh:mm:ss alone.
Use after mask2.sh: ... | ~/.cache/s12-dep2/mask2.sh | python3 <this file>. Self-test: python3 <this file> --test"""
import re, sys
h = '[0-9a-fA-F]{1,4}'
alt = '|'.join([f'(?:{h}:){{7}}{h}', f'(?:{h}:){{1,7}}:', f'(?:{h}:){{1,6}}:{h}',
    f'(?:{h}:){{1,5}}(?::{h}){{1,2}}', f'(?:{h}:){{1,4}}(?::{h}){{1,3}}', f'(?:{h}:){{1,3}}(?::{h}){{1,4}}',
    f'(?:{h}:){{1,2}}(?::{h}){{1,5}}', f'{h}:(?::{h}){{1,6}}', f':(?:(?::{h}){{1,7}}|:)'])
R = re.compile(f'(?<![0-9A-Za-z:.])(?:{alt})(?![0-9A-Za-z:])')
def mask(s): return R.sub('<IPv6>', s)
if '--test' in sys.argv:
    assert mask('ECONNREFUSED 2001:db8:1f70::999:de8:7648:6e8 port 443') == 'ECONNREFUSED <IPv6> port 443'
    assert mask('at 18:27:05') == 'at 18:27:05'
    assert mask('2001:db8:0:0:0:0:0:1 fe80::1') == '<IPv6> <IPv6>'
    print('ok'); sys.exit(0)
for line in sys.stdin: sys.stdout.write(mask(line))
