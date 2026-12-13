import PlayerCard, {
  type PitchPlayer,
  type PlayerPosition,
} from './PlayerCard';

type PitchRowProps = {
  position: PlayerPosition;
  slotsCount: number;
  players?: PitchPlayer[];
  onPlayerSelect?: (player: PitchPlayer | null, position: PlayerPosition) => void;
};

const ROW_LABELS: Record<PlayerPosition, string> = {
  GK: 'Воротар',
  DEF: 'Захисники',
  MID: 'Півзахисники',
  FWD: 'Нападники',
};

export default function PitchRow({
  position,
  slotsCount,
  players = [],
  onPlayerSelect,
}: PitchRowProps) {
  const slots = Array.from({ length: slotsCount }, (_, index) => {
    return players[index] ?? null;
  });

  return (
    <div
      role="group"
      aria-label={ROW_LABELS[position]}
      className="relative z-10 flex w-full items-center justify-center gap-2 px-2 sm:gap-4 md:gap-6"
    >
      {slots.map((player, index) => (
        <PlayerCard
          key={player?.id ?? `${position}-empty-${index}`}
          player={player}
          position={position}
          onSelect={onPlayerSelect}
        />
      ))}
    </div>
  );
}
