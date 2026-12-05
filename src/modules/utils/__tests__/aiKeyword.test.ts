import { describe, expect, it } from "vitest";

import {
	AI_DIRECT_USE_KEYWORD,
	hasAiDirectUseKeyword,
	withExcludedAiKeyword,
} from "../aiKeyword";

describe("hasAiDirectUseKeyword", () => {
	it("キーワードにAI直接使用が含まれる場合はtrueを返すこと", () => {
		expect(hasAiDirectUseKeyword(`冒険 ${AI_DIRECT_USE_KEYWORD} 魔法`)).toBe(
			true,
		);
	});

	it("キーワードにAI直接使用が含まれない場合はfalseを返すこと", () => {
		expect(hasAiDirectUseKeyword("冒険 魔法")).toBe(false);
	});

	it("undefinedや空文字の場合はfalseを返すこと", () => {
		expect(hasAiDirectUseKeyword(undefined)).toBe(false);
		expect(hasAiDirectUseKeyword("")).toBe(false);
	});
});

describe("withExcludedAiKeyword", () => {
	it("excludeAiがfalseのときは元の除外キーワードを返すこと", () => {
		expect(withExcludedAiKeyword("除外", false)).toBe("除外");
		expect(withExcludedAiKeyword(undefined, false)).toBeUndefined();
		expect(withExcludedAiKeyword("", false)).toBeUndefined();
	});

	it("excludeAiがtrueのときはAI直接使用を追加すること", () => {
		expect(withExcludedAiKeyword(undefined, true)).toBe(AI_DIRECT_USE_KEYWORD);
		expect(withExcludedAiKeyword("除外", true)).toBe(
			`除外 ${AI_DIRECT_USE_KEYWORD}`,
		);
	});

	it("すでにAI直接使用が含まれている場合は重複させないこと", () => {
		expect(withExcludedAiKeyword(AI_DIRECT_USE_KEYWORD, true)).toBe(
			AI_DIRECT_USE_KEYWORD,
		);
		expect(withExcludedAiKeyword(`除外 ${AI_DIRECT_USE_KEYWORD}`, true)).toBe(
			`除外 ${AI_DIRECT_USE_KEYWORD}`,
		);
	});
});
