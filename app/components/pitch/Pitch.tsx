import PitchRow from './PitchRow';
import type { PitchPlayer, PlayerPosition } from './PlayerCard';

export type PitchFormation = {
  def: number;
  mid: number;
  fwd: number;
};

type PitchProps = {
  players?: PitchPlayer[];
  formation?: PitchFormation;
  onPlayerSelect?: (
    player: PitchPlayer | null,
    position: PlayerPosition,
  ) => void;
};

const DEFAULT_FORMATION: PitchFormation = {
  def: 4,
  mid: 4,
  fwd: 2,
};

export default function Pitch({
  players = [],
  formation = DEFAULT_FORMATION,
  onPlayerSelect,
}: PitchProps) {
  const byPosition = (position: PlayerPosition) =>
    players.filter((player) => player.position === position);

  const rows: { position: PlayerPosition; slotsCount: number }[] = [
    { position: 'GK', slotsCount: 1 },
    { position: 'DEF', slotsCount: formation.def },
    { position: 'MID', slotsCount: formation.mid },
    { position: 'FWD', slotsCount: formation.fwd },
  ];

  return (
    <div
      role="region"
      aria-label="Футбольне поле"
      className="relative mt-5 w-full overflow-hidden rounded-xl border-2 border-white/60 bg-(--field) shadow-inner"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 48px, transparent 48px, transparent 96px)',
      }}
    >
      {/* Розмітка футбольного поля */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-lg border-2 border-white/40"
      >
        {/* Верхній штрафний майданчик (зона воротаря) */}
        <div className="mx-auto h-14 w-1/2 border-x-2 border-b-2 border-white/40 sm:h-18 sm:w-2/5" />
        <div className="mx-auto -mt-14 h-6 w-1/4 border-x-2 border-b-2 border-white/40 sm:-mt-18 sm:h-8 sm:w-1/5" />

        {/* Центральна лінія та центральне коло */}
        <div className="absolute top-1/2 right-0 left-0 -translate-y-1/2 border-t-2 border-white/40" />
        <div className="absolute top-1/2 left-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/40 sm:size-32" />
        <div className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50" />

        {/* Нижній штрафний майданчик */}
        <div className="absolute right-0 bottom-0 left-0 mx-auto h-14 w-1/2 border-x-2 border-t-2 border-white/40 sm:h-18 sm:w-2/5" />
        <div className="absolute right-0 bottom-0 left-0 mx-auto h-6 w-1/4 border-x-2 border-t-2 border-white/40 sm:h-8 sm:w-1/5" />
      </div>

      {/* 4 горизонтальні ряди: 1 GK, DEF, MID, FWD */}
      <div className="relative grid min-h-115 grid-rows-4 items-center gap-3 px-2 py-6 sm:min-h-135 sm:gap-5 sm:px-4 sm:py-8">
        {rows.map((row) => (
          <PitchRow
            key={row.position}
            position={row.position}
            slotsCount={row.slotsCount}
            players={byPosition(row.position)}
            onPlayerSelect={onPlayerSelect}
          />
        ))}
      </div>
    </div>
  );
}
