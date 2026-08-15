import { browser } from '$app/environment';
import { applyTheme, type ColorRole, type RadiusId, type Theme } from './theme';
import { defaultTheme, presets } from './presets';

const STORAGE_KEY = 'fluid-ui-theme';

const cloneTheme = (theme: Theme): Theme => ({ ...theme, colors: { ...theme.colors } });

const readStoredTheme = (): Theme => {
	if (!browser) return cloneTheme(defaultTheme);
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (!stored) return cloneTheme(defaultTheme);
		const parsed = JSON.parse(stored) as Theme;
		return {
			...cloneTheme(defaultTheme),
			...parsed,
			colors: { ...defaultTheme.colors, ...parsed.colors }
		};
	} catch {
		return cloneTheme(defaultTheme);
	}
};

class ThemeStore {
	current = $state<Theme>(cloneTheme(defaultTheme));

	load() {
		this.current = readStoredTheme();
		this.sync();
	}

	setColor(role: ColorRole, hex: string) {
		this.current.colors[role] = hex;
		this.current.name = 'Custom';
		this.sync();
	}

	setRadius(radius: RadiusId) {
		this.current.radius = radius;
		this.current.name = 'Custom';
		this.sync();
	}

	usePreset(preset: Theme) {
		this.current = cloneTheme(preset);
		this.sync();
	}

	reset() {
		this.usePreset(defaultTheme);
	}

	private sync() {
		if (!browser) return;
		applyTheme($state.snapshot(this.current), document.documentElement);
		localStorage.setItem(STORAGE_KEY, JSON.stringify($state.snapshot(this.current)));
	}
}

export const themeStore = new ThemeStore();
export { presets };
