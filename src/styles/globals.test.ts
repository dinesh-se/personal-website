import { readFileSync } from 'fs';
import path from 'path';
import postcss, { type AtRule, type Container, type Rule } from 'postcss';

const css = readFileSync(path.join(__dirname, 'globals.css'), 'utf8');

const LIGHT = {
	'--color-page': '#f8fafc',
	'--color-surface': '#ffffff',
	'--color-ink': '#0f172a',
	'--color-muted': '#475569',
	'--color-line': '#e2e8f0',
	'--color-accent': '#1d4ed8',
	'--color-accent-hover': '#1e40af',
	'--color-accent-ink': '#ffffff',
};

const DARK = {
	'--color-page': '#0b1120',
	'--color-surface': '#111a2e',
	'--color-ink': '#e2e8f0',
	'--color-muted': '#94a3b8',
	'--color-line': '#233049',
	'--color-accent': '#60a5fa',
	'--color-accent-hover': '#93c5fd',
	'--color-accent-ink': '#0b1120',
};

const colorTokens = (container: Container | undefined) => {
	const tokens: Record<string, string> = {};
	container?.each((node) => {
		if (node.type === 'decl' && node.prop.startsWith('--color-')) {
			tokens[node.prop] = node.value;
		}
	});
	return tokens;
};

const readThemes = (source: string) => {
	let light: AtRule | undefined;
	let dark: Rule | undefined;
	postcss.parse(source).each((node) => {
		if (node.type !== 'atrule') return;
		if (node.name === 'theme' && node.params === 'static') light = node;
		if (
			node.name === 'media' &&
			node.params === '(prefers-color-scheme: dark)'
		) {
			node.each((child) => {
				if (child.type === 'rule' && child.selector === ':root') dark = child;
			});
		}
	});
	return { light: colorTokens(light), dark: colorTokens(dark) };
};

describe('globals.css theme', () => {
	it('defines every light colour token in the theme', () => {
		expect(readThemes(css).light).toEqual(LIGHT);
	});

	it('overrides every colour token when the OS prefers dark', () => {
		expect(readThemes(css).dark).toEqual(DARK);
	});

	it('leaves the dark variant on the OS preference', () => {
		expect(css).not.toMatch(/@custom-variant\s+dark/);
	});

	it('detects a token missing from the dark palette', () => {
		const broken = css.replace('--color-line: #233049;', '');
		expect(readThemes(broken).dark).not.toHaveProperty('--color-line');
	});

	it('reports no tokens for a stylesheet without a theme', () => {
		expect(readThemes('body { color: red; }')).toEqual({ light: {}, dark: {} });
	});
});
