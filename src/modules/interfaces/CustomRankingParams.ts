import type { Genre, R18Site } from "narou";
import type { Except } from "type-fest";

import type { RankingType } from "./RankingType";

export interface CustomRankingParams {
	keyword?: string;
	notKeyword?: string;
	byTitle: boolean;
	byStory: boolean;
	genres: Genre[];
	min?: number;
	max?: number;
	minLength?: number;
	maxLength?: number;
	firstUpdate?: string;
	rensai: boolean;
	kanketsu: boolean;
	tanpen: boolean;
	/** true のとき API 呼び出し直前に「AI直接使用」を除外キーワードへ合成する */
	excludeAi?: boolean;
	rankingType: RankingType;
}

export type R18RankingParams = Except<CustomRankingParams, "genres"> & {
	sites: R18Site[];
};
