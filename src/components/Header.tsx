import Image from 'next/image';
import React, { Suspense } from 'react';
import DateComponent from './Date';
import NavLinks from './NavLinks';
import Link from 'next/link';
import UserInfo from './UserInfo';

const Header = () => {
  return (
    <header>
      <div className="flex items-center justify-between max-w-7xl mx-auto ">
        <div className="flex items-center p-4 w-full justify-center">
          <div className="flex items-center justify-center gap-2 ">
            <Link href="/">
              <Image
                src="/images.png"
                alt="Profile Image"
                height={50}
                width={50}
                className="rounded-full"
              />
            </Link>

            <div>
              <h4 className='font-semibold text-red-600 text-xl'>News Bangla 24</h4>
              <DateComponent />
            </div>
          </div>
        </div>

       <UserInfo/>
      </div>

      <Suspense fallback={<nav>Loading...</nav>}>
        <NavLinks />
      </Suspense>
    </header>
  );
};

export default Header;