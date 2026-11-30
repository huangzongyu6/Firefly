import type { CollectionEntry } from "astro:content";

export const sortDynamics = (
	entries: CollectionEntry<"dynamic">[],
): CollectionEntry<"dynamic">[] =>
	entries.sort(
		(a, b) => b.data.published.getTime() - a.data.published.getTime(),
	);

export const dynamicSlug = (id: string): string =>
	id.replace(/\.(md|mdx)$/i, "");

export const dynamicAnchor = (id: string): string =>
	`dynamic-${id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

export const dynamicPlainText = (entry: CollectionEntry<"dynamic">): string =>
	(entry.body || "")
		.replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/[#>*_`~[\]()-]/g, " ")
		.replace(/\s+/g, " ")
		.trim();

// 保留换行的纯文本版本：用于侧栏/右栏展示完整动态（将多余空行收敛为单次换行）
export const dynamicMultilineText = (
	entry: CollectionEntry<"dynamic">,
): string =>
	(entry.body || "")
		.replace(/!\[[^\]]*\]\([^)]+\)/g, "")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/<[^>]+>/g, "")
		.replace(/[#>*_`~]/g, "")
		.replace(/[ \t]+/g, " ")
		.split("\n")
		.map((line) => line.trim())
		.filter((line) => line.length > 0)
		.join("\n")
		.trim();

export const dynamicSearchText = (entry: CollectionEntry<"dynamic">): string =>
	dynamicPlainText(entry).toLocaleLowerCase();
