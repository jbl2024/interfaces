"""Optional browser smoke tests. Run with Python + Playwright + Chromium.

Runs the shared action-contract suite in tests/inline_smoke.py. The specimens
share data-action/data-value/data-field controls and the interfaces:action
message protocol, not a presentation: the checks drive real showroom pages over
HTTP and assert outcomes (pressed state, row counts, readout text, sync), so
dedicated renderers with their own markup and labels pass unchanged. Run from
the project root:  python tests/smoke.py
"""
import runpy
from pathlib import Path

runpy.run_path(str(Path(__file__).resolve().parent / 'inline_smoke.py'), run_name='__main__')
