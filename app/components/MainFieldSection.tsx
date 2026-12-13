import Pitch, { type PitchFormation } from './pitch/Pitch';
import type { PitchPlayer, PlayerPosition } from './pitch/PlayerCard';

type MainFieldSectionProps = {
  players?: PitchPlayer[];
  formation?: PitchFormation;
  bank?: number;
  transfersInCount?: number;
  transfersOutCount?: number;
  onPlayerSelect?: (player: PitchPlayer | null, position: PlayerPosition) => void;
};

export default function MainFieldSection({
  players = [],
  formation = { def: 4, mid: 4, fwd: 2 },
  bank,
  transfersInCount = 0,
  transfersOutCount = 0,
  onPlayerSelect,
}: MainFieldSectionProps) {
  const totalSlots = 1 + formation.def + formation.mid + formation.fwd;

  return (
    <section
      aria-label="Основне поле"
      className="rounded-2xl border border-(--color-base-300) bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-lg leading-8 text-[#55574f]">
          Створюй свою команду, обирай гравців і стеж за перебігом сезону.
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold tabular-nums">
          {(transfersInCount > 0 || transfersOutCount > 0) && (
            <span className="rounded-full bg-(--color-info) px-3 py-1 text-(--color-info-text)">
              Трансфери: +{transfersInCount} / -{transfersOutCount}
            </span>
          )}
          {bank !== undefined && (
            <span className="rounded-full bg-(--color-accent) px-3 py-1 text-(--color-accent-content)">
              Банк: {bank.toFixed(1)}
            </span>
          )}
          <span className="rounded-full bg-(--main-bg) px-3 py-1 text-(--main-text)">
            Обрано: {players.length} / {totalSlots}
          </span>
        </div>
      </div>
      <Pitch
        players={players}
        formation={formation}
        onPlayerSelect={onPlayerSelect}
      />
    </section>
  );
}
