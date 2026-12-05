import { createFileRoute } from "@tanstack/react-router";

import {
	R18RankingPage,
	type R18RankingSearch,
} from "@/components/ui/ranking/R18RankingPage";
import { prefetchR18Ranking } from "@/modules/data/prefetch";
import { RankingType, RankingTypeName } from "@/modules/interfaces/RankingType";
import {
	MAIN_PAGE_CACHE_OPTIONS,
	createCacheHeaders,
} from "@/modules/utils/cacheMiddleware";
import { parseR18RankingParams } from "@/modules/utils/parseSearch";

export const Route = createFileRoute("/r18/ranking/{-$type}")({
	ssr: false,
	validateSearch: (search: Record<string, unknown>): R18RankingSearch => {
		return {
			keyword: search.keyword as string | undefined,
			not_keyword: search.not_keyword as string | undefined,
			by_title: search.by_title as string | undefined,
			by_story: search.by_story as string | undefined,
			sites: search.sites as string | undefined,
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
		const params = parseR18RankingParams(type, search);
		prefetchR18Ranking(queryClient, params, 1);
	},
	component: R18RankingPageWrapper,
	head: ({ params: { type } }) => {
		const rankingType = (type ?? RankingType.Daily) as RankingType;
		return {
			meta: [
				{
					title: `R18${RankingTypeName[rankingType]}ランキング - なろうランキングビューワ`,
				},
			],
		};
	},
	headers: () => createCacheHeaders(MAIN_PAGE_CACHE_OPTIONS),
});

function R18RankingPageWrapper() {
	const { type } = Route.useParams();
	const search = Route.useSearch();

	const rankingType = (type ?? RankingType.Daily) as RankingType;
	return <R18RankingPage rankingType={rankingType} search={search} />;
}
