/**
 * Renders resume/resume.html to an ATS-friendly PDF with clickable links.
 * Usage: npm run resume
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { chromium } from '@playwright/test';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'resume', 'resume.html');
const output = path.join(root, 'public', 'Jackson-Flutter-Developer-Resume.pdf');

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();

process.stdout.write(`Resume written to ${path.relative(root, output)}\n`);
