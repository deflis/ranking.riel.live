/** AdSenseポリシー上、R18ページでは広告を出してはならない。 */
export function isR18Path(pathname: string): boolean {
	return pathname === "/r18" || pathname.startsWith("/r18/");
}
