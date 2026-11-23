import cliChangelog from '@digdir/designsystemet/CHANGELOG.md?raw';
import cliPackage from '@digdir/designsystemet/package.json';
import cssChangelog from '@digdir/designsystemet-css/CHANGELOG.md?raw';
import cssPackage from '@digdir/designsystemet-css/package.json';
import reactChangelog from '@digdir/designsystemet-react/CHANGELOG.md?raw';
import reactPackage from '@digdir/designsystemet-react/package.json';
import typesChangelog from '@digdir/designsystemet-types/CHANGELOG.md?raw';
import typesPackage from '@digdir/designsystemet-types/package.json';
import webChangelog from '@digdir/designsystemet-web/CHANGELOG.md?raw';
import webPackage from '@digdir/designsystemet-web/package.json';
import parseChangelog from 'changelog-parser';

export const PackageName = {
  Cli: 'cli',
  Css: 'css',
  React: 'react',
  Web: 'web',
  Types: 'types',
};
export type PackageNameType = (typeof PackageName)[keyof typeof PackageName];
export const PackageId = {};

const packageMap = {
  [PackageName.Cli]: { changelogText: cliChangelog, packageJson: cliPackage },
  [PackageName.Css]: { changelogText: cssChangelog, packageJson: cssPackage },
  [PackageName.React]: {
    changelogText: reactChangelog,
    packageJson: reactPackage,
  },
  [PackageName.Web]: { changelogText: webChangelog, packageJson: webPackage },
  [PackageName.Types]: {
    changelogText: typesChangelog,
    packageJson: typesPackage,
  },
} as const;

export async function getChangelog(pkg: PackageNameType) {
  const p = packageMap[pkg];
  const changelog = await parseChangelog({
    text: p.changelogText,
  });

  return {
    changelog,
    packageJson: p.packageJson,
  };
}

export function getPackages() {
  return Object.entries(packageMap).map(([id, x]) => ({
    name: x.packageJson.name,
    description: x.packageJson.description,
    id,
  }));
}
