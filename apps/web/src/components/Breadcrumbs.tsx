import { ChevronRight, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useFolderPath } from "../hooks.js";

interface Props {
  folderId: string | null;
  /** If set, rendered as a non-link trailing segment (e.g. bookmark title). */
  trailing?: string;
}

/**
 * Breadcrumbs from root → current folder. Each segment is a link except the
 * last (the active folder). Supports an optional trailing label for bookmark
 * detail pages.
 */
export function Breadcrumbs({ folderId, trailing }: Props) {
  const { t } = useTranslation();
  const path = useFolderPath(folderId);
  const lastFolderIdx = path.length - 1;

  const ancestor =
    "block max-w-[14rem] truncate rounded px-1.5 py-0.5 text-slate-500 underline-offset-4 hover:bg-slate-100 hover:text-slate-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100";
  const current =
    "block rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500 dark:bg-slate-800 dark:text-slate-50";
  const separator = (
    <ChevronRight
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-600"
    />
  );

  return (
    <nav aria-label={t("breadcrumbs.breadcrumb")} className="min-w-0 text-sm">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to="/" className={`flex items-center gap-1 ${ancestor}`}>
            <Home aria-hidden="true" className="h-3.5 w-3.5" />
            <span>{t("breadcrumbs.home")}</span>
          </Link>
        </li>
        {path.map((f, i) => {
          const isLast = i === lastFolderIdx && !trailing;
          return (
            <li key={f.id} className="flex min-w-0 items-center gap-1">
              {separator}
              <Link
                to={`/folder/${f.id}`}
                aria-current={isLast ? "page" : undefined}
                title={isLast ? undefined : f.name}
                className={isLast ? current : ancestor}
              >
                {f.name}
              </Link>
            </li>
          );
        })}
        {trailing && (
          <li className="flex min-w-0 items-center gap-1">
            {separator}
            <span aria-current="page" className={current}>
              {trailing}
            </span>
          </li>
        )}
      </ol>
    </nav>
  );
}
