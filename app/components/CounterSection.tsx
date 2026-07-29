'use client';

import { useState } from 'react';
import { OctaneCompat } from 'octane/react';
import { CounterDisplay } from './CounterDisplay';
import { CounterButton } from './CounterButton';

export function CounterSection() {
  const [count, setCount] = useState(100);
  const [userStatus, setUserStatus] = useState("Aktif");

  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      <OctaneCompat>
        <CounterDisplay count={count} userStatus={userStatus} />
      </OctaneCompat>
      <OctaneCompat>
        <CounterButton
          count={count}
          setCount={setCount}
          userStatus={userStatus}
          setUserStatus={setUserStatus}
        />
      </OctaneCompat>
    </section>
  );
}
