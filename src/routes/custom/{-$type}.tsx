import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { DotLoader } from "@/components/ui/atoms/Loader";
import { CustomRankingForm } from "@/components/ui/custom/CustomRankingForm";
import { CustomRankingRender } from "@/components/ui/ranking/CustomRankingRender";
import type { CustomRankingParams } from "@/modules/interfaces/CustomRankingParams";
import { RankingType, RankingTypeName } from "@/modules/interfaces/RankingType";

type CustomRankingSearch = {
	keyword?: string;
	not_keyword?: string;
	by_title?: string;
	by_story?: string;
	genres?: string;
	min?: string;
	max?: string;
	min_length?: string;
	max_length?: string;
	first_update?: string;
	rensai?: string;
	kanketsu?: string;
	tanpen?: string;
	exclude_ai?: string;
};

import { prefetchCustomRanking } from "@/modules/data/prefetch";
import {
	MAIN_PAGE_CACHE_OPTIONS,
	createCacheHeaders,
} from "@/modules/utils/cacheMiddleware";
import {
	buildCustomRankingSearch,
	parseCustomRankingParams,
} from "@/modules/utils/parseSearch";

export const Route = createFileRoute("/custom/{-$type}")({
	// クエリによらない静的HTMLを配信し、検索とデータ取得はブラウザーで実行する。
	ssr: false,
	pendingComponent: DotLoader,
	validateSearch: (search: Record<string, unknown>): CustomRankingSearch => {
		return {
			keyword: search.keyword as string | undefined,
			not_keyword: search.not_keyword as string | undefined,
			by_title: search.by_title as string | undefined,
			by_story: search.by_story as string | undefined,
			genres: search.genres as string | undefined,
			min: search.min as string | undefined,
			max: search.max as string | undefined,
			min_length: search.min_length as string | undefined,
			max_length: search.max_length as string | undefined,
			first_update: search.first_update as string | undefined,
			rensai: search.rensai as string | undefined,
			kanketsu: search.kanketsu as string | undefined,
			tanpen: search.tanpen as string | undefined,
			exclude_ai: search.exclude_ai as string | undefined,
		};
	},
	loaderDeps: ({ search }) => ({ search }),
	loader: async ({
		context: { queryClient },
		params: { type },
		deps: { search },
	}) => {
		const params = parseCustomRankingParams(type, search);
		prefetchCustomRanking(queryClient, params, 1);
	},
	component: CustomRankingPage,
	head: ({ params: { type } }) => {
		const rankingType = (type ?? RankingType.Daily) as RankingType;
		return {
			meta: [
				{
					title: `カスタム${RankingTypeName[rankingType]}ランキング - なろうランキングビューワ`,
				},
			],
		};
	},
	headers: () => createCacheHeaders(MAIN_PAGE_CACHE_OPTIONS),
});

function CustomRankingPage() {
	const { type } = Route.useParams();
	const search = Route.useSearch();
	const navigate = useNavigate();

	const params = parseCustomRankingParams(type, search);

	const handleSearch = (newParams: CustomRankingParams) => {
		navigate({
			to: "/custom/{-$type}",
			params: { type: newParams.rankingType },
			search: (_) => buildCustomRankingSearch(newParams),
		});
	};

	return (
		<>
			<CustomRankingForm params={params} onSearch={handleSearch} />
			<CustomRankingRender params={params} />
		</>
	);
}
