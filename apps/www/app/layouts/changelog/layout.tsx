import { Outlet } from 'react-router';
import { Sidebar, type SidebarProps } from '~/_components/sidebar/sidebar';
import { getChangelog, getPackages } from '~/routes/changelog/utils';

export const loader = async ({ params: { lang } }: Route.LoaderArgs) => {
  if (!lang) {
    throw new Response('Not Found', {
      status: 404,
      statusText: 'Not Found',
    });
  }

  const cats: SidebarProps['cats'] = {
    Changelog: getPackages().map((x) => ({
      title: x.name,
      url: `${lang}/changelog/${x.id}`,
    })),
  };

  return { cats };
};

export default function Layout({ loaderData: { cats } }: Route.ComponentProps) {
  return (
    <div className={'l-content-container'} data-color='neutral'>
      <Sidebar cats={cats} title={'Components'} hideCatTitle />
      <Outlet />
    </div>
  );
}
