import { Link, createFileRoute } from "@tanstack/react-router";
import { FaCog } from "react-icons/fa";

import { Paper } from "@/components/ui/atoms/Paper";
import { SelfAd } from "@/components/ui/common/SelfAd";
import { RankingType } from "@/modules/interfaces/RankingType";
import { buildCustomRankingSearch } from "@/modules/utils/parseSearch";

import styles from "@/components/ui/about/AboutPage.module.css";

export const Route = createFileRoute("/about")({
	component: AboutPage,
	head: () => ({
		meta: [{ title: "このサイトについて - なろうランキングビューワ" }],
	}),
});

function AboutPage() {
	return (
		<div className={styles.sections}>
			<Paper className={styles.panel}>
				<h2 className={styles.title}>このサイトについて</h2>
				<section className={styles.paragraphs}>
					<p>
						本サービス「なろうランキングビューワ」は
						<a href="https://twitter.com/narou_riel">なろう系VTuberリイエル</a>
						が運営しております。
						（本サービスは小説家になろうとは直接的には無関係であり、本サービスは株式会社ヒナプロジェクトが提供するものではありません。）
					</p>
					<p>
						本サービスは小説家になろうのページでは提供されない「なろうデベロッパーAPI」のデータを見やすい形で提供することを目的としております。
						皆様のスコップライフが充実することを祈って本サービスを作っております。要望等があればTwitter等でお気軽にお問い合わせください。
					</p>
				</section>
			</Paper>
			<Paper className={styles.panel}>
				<h2 className={styles.title}>おすすめの使い方</h2>
				<section className={styles.paragraphs}>
					<p>
						<Link to="/">ランキング</Link>
						ではフィルターをクリックし、最大話数を指定することができます。
						これによってまだ投稿されている話数が多くない小説のみを読むことができます。
						また、「AI直接使用を除外」を選ぶと、なろう側でAI直接使用と設定された作品を除けます（間接利用などはAPIで判別できないため対象外です）。
						こちらのフィルターはブラウザごとに記録されており、次の閲覧時に再度反映されるようになっています。
					</p>
					<p>
						<Link
							to="/custom/{-$type}"
							params={{ type: RankingType.All }}
							search={(_) => ({})}
						>
							カスタムランキング
						</Link>
						では、右上の「
						<FaCog className={styles.icon} />
						編集」ボタンをクリックすることによりランキングをカスタマイズすることができます。
						例えば、
						<Link
							to="/custom/{-$type}"
							params={{ type: RankingType.All }}
							search={() => buildCustomRankingSearch({ keyword: "悪役令嬢" })}
						>
							悪役令嬢
						</Link>
						や
						<Link
							to="/custom/{-$type}"
							params={{ type: RankingType.All }}
							search={() => buildCustomRankingSearch({ keyword: "VRMMO" })}
						>
							VRMMO
						</Link>
						のランキングを作ったりすることができます。
						ぜひカスタマイズして、あなた好みのランキングを作ってみてください。
						いいランキングができれば共有ボタンで共有してもらえると嬉しいです。
					</p>
					<p>
						各ページはブックマークやホーム画面に追加して保存ができます。ぜひ登録してください。
					</p>
				</section>
			</Paper>
			<Paper className={styles.panel}>
				<section className={styles.paragraphs}>
					<p>
						データの取得には
						<a href="https://dev.syosetu.com/">なろうデベロッパーAPI</a>
						を利用しております。
					</p>
					<p>
						「なろう」および「小説家になろう」は株式会社ヒナプロジェクトの登録商標です。
					</p>
					<p>
						運営者は、本サービスの利用による利用者の不利益・損害に関して一切の責任を負わないものとします。
						ヒナプロジェクトが提供するものでもないため、ヒナプロジェクトへと問い合わせをすることもおやめください。
					</p>
				</section>
			</Paper>
			<Paper className={styles.panel}>
				<SelfAd />
			</Paper>
		</div>
	);
}
