import { useState } from 'octane';
import { CounterDisplay } from './CounterDisplay.tsrx';
import { CounterButton } from './CounterButton.tsrx';

export function CounterSection() {
  const [count, setCount] = useState(100);
  const [userStatus, setUserStatus] = useState("Aktif");

  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
      <CounterDisplay count={count} userStatus={userStatus} />
      <CounterButton
        count={count}
        setCount={setCount}
        userStatus={userStatus}
        setUserStatus={setUserStatus}
      />
    </section>
  );
}
