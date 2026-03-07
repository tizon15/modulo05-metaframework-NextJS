import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import classes from './layout.module.css';
import './material-icons.css';
import { routeConstants } from '#core/constants';
interface Props {
  children: React.ReactNode;
}

const RootLayout = (props: Props) => {
  const { children } = props;
  return (
    <>
      <html lang="en">
        <body>
          <nav className={classes.nav}>
            <Link href={routeConstants.root} className={classes.link}>
              <Image src="/home-logo.png" alt="logo" width="32" height="23" />
              <h1 className={classes.title}>Casas Rurales</h1>
            </Link>
            <Link href={routeConstants.root} className={classes.link}>
              <span>Inicio</span>
            </Link>
          </nav>
          <main className={classes.main}>{children}</main>
        </body>
      </html>
    </>
  );
};

export default RootLayout;
