import {
  Alert,
  Heading,
  type HeadingProps,
  Link,
  type LinkProps,
  Paragraph,
  Textfield,
  useDebounceCallback,
} from '@digdir/designsystemet-react';
import cl from 'clsx';
import type { ChangeEvent } from 'react';
import { Link as RRLink, useSearchParams } from 'react-router';
import {
  MDXComponents,
  MdxHeading,
} from '~/_components/mdx-components/mdx-components';
import { TableOfContents } from '~/_components/table-of-contents/toc';
import { generateFromMdx } from '~/_utils/generate-from-mdx';
import type { Route } from './+types/changelog';
import classes from './page.module.css';
import { getChangelog } from './utils';

export async function loader(props: Route.LoaderArgs) {
  const changelog = await getChangelog(props.params.package);
  const versions = await Promise.all(
    changelog.changelog.versions.map(async (x) => ({
      version: x.version,
      date: x.date,
      mdx: await generateFromMdx(x.body),
    })),
  );
  return {
    versions,
    changelog,
  };
}

export default function Changelog(props: Route.ComponentProps) {
  const lang = props.params.lang;
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q');
  const versions = props.loaderData.versions.filter((x) =>
    q ? x.version?.includes(q) : true,
  );
  const onChange = useDebounceCallback(
    (event: ChangeEvent<HTMLInputElement, HTMLInputElement>) =>
      setSearchParams({ q: event.target.value }),
    500,
  );

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <Heading>{props.loaderData.changelog.packageJson.name}</Heading>
        <Paragraph data-size='lg' lang='en'>
          {props.loaderData.changelog.packageJson.description}
        </Paragraph>
        <Textfield label='Søk' defaultValue={q ?? ''} onChange={onChange} />
        {lang !== 'en' && <Alert data-color='info'>english only</Alert>}
      </div>

      <TableOfContents
        items={versions.map((x) => ({
          title: x.version ?? 'undefined',
          id: x.version ?? 'undefined',
          level: 2,
        }))}
      />

      <div>
        {versions.map((y) => (
          <div
            key={y.version}
            className={cl('u-rich-text', classes.versionCard)}
          >
            <MdxHeading id={y.version!} data-size='lg' level={2}>
              {y.version}
              <Link asChild>
                <RRLink to={`#${y.version}`}>
                  <span className='icon icon-link' />
                </RRLink>
              </Link>
            </MdxHeading>
            <MDXComponents
              code={y.mdx.code}
              components={{
                h3: ({ id, ...props }: HeadingProps) => (
                  <MdxHeading
                    level={3}
                    data-size='sm'
                    id={id ? `${id}-${y.version}` : id}
                    {...props}
                  />
                ),
                a: ({ href, ...props }: LinkProps) => {
                  // Changelogs may link to headings inside of themselves,
                  // so to fix them anchor them to a given version
                  if (href?.startsWith('#')) href = `${href}-${y.version}`;
                  return (
                    <Link {...props} asChild>
                      <RRLink to={href || ''}>{props.children}</RRLink>
                    </Link>
                  );
                },
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
