# WordPress Security & Vulnerability Audit

A vibe-coded, client-side browser tool for auditing a WordPress site's publicly exposed WordPress version, PHP version, plugins, and themes against the live WPVulnerability API.

## Features

- Zero-backend execution (`wp-vuln-audit.html`) with CORS proxy fallbacks for target probing
- Detects WordPress core and PHP versions alongside publicly exposed plugins and themes
- Ranks findings by severity (`CRITICAL`, `HIGH`, `MODERATE`, `LOW`, `UNKNOWN`) and CVSS score
- Displays descriptions, identifiers, remediation steps, reference links, and raw API data
- Generates and exports a Markdown audit report

## Usage

Open `index.html` in a browser, enter a target URL, and run the audit. Only scan sites you own or are authorized to test.