import {
  Card,
  Link as DSLink,
  Heading,
  Paragraph,
} from '@digdir/designsystemet-react';
import { Link } from 'react-router';
import type { Route } from './+types/page';
import classes from './page.module.css';
import { getPackages } from './utils';

export default async function Changelog(props: Route.ComponentProps) {
  return (
    <div className={classes.packageCards}>
      {getPackages().map((x) => (
        <Card key={x.name}>
          <Heading>
            <DSLink href={x.id} asChild>
              <Link to={x.id}>{x.name}</Link>
            </DSLink>
          </Heading>
          <Paragraph lang='en'>{x.description}</Paragraph>
        </Card>
      ))}
    </div>
  );
}
