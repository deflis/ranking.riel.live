import { describe, expect, it } from "vitest";

import { isR18Path } from "../isR18Path";

describe("isR18Path", () => {
	it.each(["/r18", "/r18/", "/r18/ranking/d", "/r18/detail/n1234ab"])(
		"%s はR18ページと判定すること",
		(pathname) => {
			expect(isR18Path(pathname)).toBe(true);
		},
	);

	it.each([
		"/",
		"/ranking",
		"/ranking/d",
		"/detail/n1234ab",
		"/custom/d",
		"/about",
		"/r18foo",
	])("%s はR18ページではないと判定すること", (pathname) => {
		expect(isR18Path(pathname)).toBe(false);
	});
});
