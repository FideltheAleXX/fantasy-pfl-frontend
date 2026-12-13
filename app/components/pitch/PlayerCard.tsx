import { Plus, Shirt } from 'lucide-react';

export type PlayerPosition = 'GK' | 'DEF' | 'MID' | 'FWD';

export type PitchPlayer = {
  id: string;
  name: string;
  position: PlayerPosition;
  club?: string;
  price?: string;
  points?: number;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
};

type PlayerCardProps = {
  player?: PitchPlayer | null;
  position: PlayerPosition;
  onSelect?: (player: PitchPlayer | null, position: PlayerPosition) => void;
};

const POSITION_LABELS: Record<PlayerPosition, string> = {
  GK: 'ВР',
  DEF: 'ЗХ',
  MID: 'ПЗ',
  FWD: 'НП',
};

export default function PlayerCard({
  player,
  position,
  onSelect,
}: PlayerCardProps) {
  if (!player) {
    return (
      <button
        type="button"
        onClick={() => onSelect?.(null, position)}
        aria-label={`Додати гравця на позицію ${position}`}
        className="group flex w-16 flex-col items-center gap-1 rounded-lg border border-dashed border-white/60 bg-black/15 px-1.5 py-2 text-white/90 transition hover:border-white hover:bg-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-20 sm:py-2.5"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-white/25 sm:size-8">
          <Plus aria-hidden="true" className="size-4" />
        </span>
        <span className="text-[11px] font-semibold tracking-wide uppercase">
          {POSITION_LABELS[position]}
        </span>
      </button>
    );
  }

  const badge = player.isCaptain ? 'C' : player.isViceCaptain ? 'V' : null;
  const subText =
    player.points !== undefined
      ? `${player.points} очк.`
      : player.price ?? player.club ?? POSITION_LABELS[position];

  return (
    <button
      type="button"
      onClick={() => onSelect?.(player, position)}
      aria-label={`${player.name} (${position})`}
      className="group relative flex w-16 flex-col items-center transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-22"
    >
      {badge && (
        <span
          aria-label={player.isCaptain ? 'Капітан' : 'Віце-капітан'}
          className="absolute -top-1 right-1 z-10 flex size-4 items-center justify-center rounded-full bg-(--color-accent) text-[10px] font-bold text-(--color-accent-content) shadow-sm sm:right-2"
        >
          {badge}
        </span>
      )}

      <div className="relative flex size-9 items-center justify-center rounded-full bg-white/15 text-white drop-shadow-sm transition group-hover:bg-white/25 sm:size-11">
        <Shirt
          aria-hidden="true"
          className={
            position === 'GK'
              ? 'size-6 fill-(--color-accent) text-(--color-accent-content) sm:size-7'
              : 'size-6 fill-(--card-bg) text-(--color-button) sm:size-7'
          }
        />
      </div>

      <div className="mt-1 w-full overflow-hidden rounded-md shadow-sm">
        <div className="truncate bg-(--card-bg) px-1 py-0.5 text-center text-[11px] font-semibold text-(--main-text) sm:text-xs">
          {player.name}
        </div>
        <div className="truncate bg-(--color-button) px-1 py-0.5 text-center text-[10px] font-medium text-(--color-button-text)">
          {subText}
        </div>
      </div>
    </button>
  );
}
