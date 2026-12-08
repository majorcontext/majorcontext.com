export const goModules = [
  'harness',
  'motte',
  'ward',
  'tools',
  'oriel',
  'dungeon',
  'gatekeeper',
  'keep',
  'moat',
] as const;

/** Modules with no docs on this site; /<name>/ redirects to the GitHub repo. */
export const goRedirectModules = ['harness', 'motte', 'ward', 'tools', 'oriel', 'dungeon'] as const;

export const goImportHost = 'majorcontext.com';
export const goGithubOrg = 'https://github.com/majorcontext';

export interface GoVanityMeta {
  importContent: string;
  sourceContent: string;
}

/** Returns the go-import and go-source meta content for a URL path, or undefined. */
export function goVanityMeta(pathname: string): GoVanityMeta | undefined {
  const name = pathname.split('/').filter(Boolean)[0];
  if (!name || !(goModules as readonly string[]).includes(name)) return undefined;
  const prefix = `${goImportHost}/${name}`;
  const repo = `${goGithubOrg}/${name}`;
  return {
    importContent: `${prefix} git ${repo}`,
    sourceContent: `${prefix} ${repo} ${repo}/tree/main{/dir} ${repo}/blob/main{/dir}/{file}#L{line}`,
  };
}
