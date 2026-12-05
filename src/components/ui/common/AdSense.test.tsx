// @vitest-environment happy-dom

import {
	RouterProvider,
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
} from "@tanstack/react-router";
import { Provider, createStore } from "jotai";
import { act } from "react";
import { type Root, createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { adModeAtom } from "../../../modules/atoms/global";
import AdSense from "./AdSense";

vi.mock("./AdSense.module.css", () => ({
	default: { container: "container", ad: "ad" },
}));

let root: Root;
let container: HTMLDivElement;

beforeEach(() => {
	vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
	container = document.createElement("div");
	document.body.appendChild(container);
	root = createRoot(container);
});

afterEach(async () => {
	await act(async () => root.unmount());
	container.remove();
	document.getElementById("google-adsense")?.remove();
	vi.unstubAllGlobals();
});

async function renderAt(path: string, adMode = true) {
	const store = createStore();
	store.set(adModeAtom, adMode);

	const rootRoute = createRootRoute();
	const catchAll = createRoute({
		getParentRoute: () => rootRoute,
		path: "$",
		component: () => <AdSense />,
	});
	const router = createRouter({
		routeTree: rootRoute.addChildren([catchAll]),
		history: createMemoryHistory({ initialEntries: [path] }),
		defaultPendingMinMs: 0,
	});

	await act(async () => {
		await router.load();
		root.render(
			<Provider store={store}>
				<RouterProvider router={router} />
			</Provider>,
		);
	});
}

describe("AdSense", () => {
	it("通常ページでは広告枠を描画すること", async () => {
		await renderAt("/ranking");
		expect(container.querySelector(".adsbygoogle")).not.toBeNull();
	});

	it("R18ページでは広告枠を描画しないこと", async () => {
		await renderAt("/r18/ranking/d");
		expect(container.querySelector(".adsbygoogle")).toBeNull();
	});

	it("広告オフ時は通常ページでも描画しないこと", async () => {
		await renderAt("/ranking", false);
		expect(container.querySelector(".adsbygoogle")).toBeNull();
	});
});
