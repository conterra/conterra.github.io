import config from './config.json';

const displayNames: Record<string, string> = config.BundleNames.displayNames;
const abbreviations = new Set(config.BundleNames.abbreviations);

/**
 * Turns a repository name like "mapapps-toc-action-datatable" into a display name like "TOC Action Datatable".
 * Names listed in config.json (BundleNames.displayNames) are used as they are.
 */
export function formatBundleName(repositoryName: string): string {
    if (displayNames[repositoryName]) {
        return displayNames[repositoryName];
    }
    return repositoryName
        .replace(/^mapapps-/, '')
        .split('-')
        .filter(Boolean)
        .map((word) => abbreviations.has(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
