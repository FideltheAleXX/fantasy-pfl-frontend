import Footer from '../components/Footer';
import Header from '../components/Header';
import SquadBuilder from '../components/SquadBuilder';

export default function Home() {
  const navs = [
    { id: 1, title: 'Моя Команда' },
    { id: 2, title: 'Трансфери' },
    { id: 3, title: 'Очки' },
    { id: 4, title: 'Травми' },
    { id: 5, title: 'Статистика' },
  ];
  return (
    <div className="flex min-h-screen flex-col bg-(--card-bg) text-(--main-text)">
      <Header />

      <main>
        <nav
          aria-label="Розділи"
          className="mb-6 border-b border-(--color-base-300)"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navs.map((nav) => {
              return (
                <li key={nav.id} className="pb-3 text-(--main-text)">
                  {nav.title}
                </li>
              );
            })}
          </ul>
        </nav>
        <SquadBuilder />
      </main>

      <Footer />
    </div>
  );
}
