/** 小説家になろうが「直接使用」作品に自動付与するキーワード */
export const AI_DIRECT_USE_KEYWORD = "AI直接使用";

export function hasAiDirectUseKeyword(keyword: string | undefined): boolean {
	if (!keyword) {
		return false;
	}
	return keyword.split(/\s+/).includes(AI_DIRECT_USE_KEYWORD);
}

/** 除外キーワードに「AI直接使用」を合成する */
export function withExcludedAiKeyword(
	notKeyword: string | undefined,
	excludeAi?: boolean,
): string | undefined {
	if (!excludeAi) {
		return notKeyword || undefined;
	}
	const parts = (notKeyword ?? "").split(/\s+/).filter(Boolean);
	if (!parts.includes(AI_DIRECT_USE_KEYWORD)) {
		parts.push(AI_DIRECT_USE_KEYWORD);
	}
	return parts.length > 0 ? parts.join(" ") : undefined;
}
