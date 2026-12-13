'use client';

import { useState } from 'react';
import { Plus, RotateCcw, Search, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import type { Player } from '@/lib/stores/useTransfersStore';
import type { PlayerPosition } from './pitch/PlayerCard';

export type HomeSidebarPlayer = Player;

type HomeSidebarProps = {
  players?: HomeSidebarPlayer[];
  initialSelectedPlayerIds?: string[];
  selectedPlayerIds?: Set<string>;
  bank?: number;
  onTogglePlayer?: (player: HomeSidebarPlayer) => void;
  onReset?: () => void;
  isPositionFull?: (position: PlayerPosition) => boolean;
  positionFilter?: PlayerPosition | 'ALL';
  onPositionFilterChange?: (position: PlayerPosition | 'ALL') => void;
};

const POSITION_BADGE_LABELS: Record<PlayerPosition, string> = {
  GK: 'ВР',
  DEF: 'ЗХ',
  MID: 'ПЗ',
  FWD: 'НП',
};

const FILTER_OPTIONS: { value: PlayerPosition | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Всі' },
  { value: 'GK', label: 'ВР' },
  { value: 'DEF', label: 'ЗХ' },
  { value: 'MID', label: 'ПЗ' },
  { value: 'FWD', label: 'НП' },
];

export default function HomeSidebar({
  players = [],
  initialSelectedPlayerIds = [],
  selectedPlayerIds: controlledSelectedIds,
  bank,
  onTogglePlayer,
  onReset,
  isPositionFull,
  positionFilter = 'ALL',
  onPositionFilterChange,
}: HomeSidebarProps) {
  const [internalSelectedIds, setInternalSelectedIds] = useState(
    () => new Set(initialSelectedPlayerIds),
  );
  const [searchQuery, setSearchQuery] = useState('');

  const selectedPlayerIds = controlledSelectedIds ?? internalSelectedIds;

  function handleToggle(player: HomeSidebarPlayer) {
    if (onTogglePlayer) {
      onTogglePlayer(player);
      return;
    }

    setInternalSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(player.id)) {
        next.delete(player.id);
      } else {
        next.add(player.id);
      }
      return next;
    });
  }

  function handleReset() {
    if (onReset) {
      onReset();
      return;
    }
    setInternalSelectedIds(new Set());
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPlayers = players.filter((player) => {
    if (positionFilter !== 'ALL' && player.position !== positionFilter) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      player.displayName.toLowerCase().includes(normalizedQuery) ||
      player.club?.toLowerCase().includes(normalizedQuery) ||
      player.position.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <aside className="rounded-2xl border border-(--color-base-300) bg-white p-6">
      <div className="flex items-baseline justify-between gap-2">
        <div className="text-2xl font-semibold">Вибір гравця</div>
        {bank !== undefined && (
          <span className="rounded-full bg-(--main-bg) px-3 py-1 text-sm font-semibold text-(--main-text) tabular-nums">
            Банк: {bank.toFixed(1)}
          </span>
        )}
      </div>

      <div className="relative mt-4">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label="Пошук"
          className="pl-9"
          placeholder="Пошук"
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
      </div>

      {onPositionFilterChange && (
        <div
          role="group"
          aria-label="Фільтр за позицією"
          className="mt-3 flex flex-wrap gap-1.5"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = positionFilter === option.value;
            return (
              <Button
                key={option.value}
                type="button"
                size="sm"
                variant={isActive ? 'secondary' : 'outline'}
                onClick={() => onPositionFilterChange(option.value)}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        className="mt-3"
        onClick={handleReset}
      >
        <RotateCcw aria-hidden="true" />
        Відмінити
      </Button>

      <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 text-sm">
        <div className="font-medium text-muted-foreground">Поз.</div>
        <div className="font-medium text-muted-foreground">Гравець</div>
        <div className="font-medium text-muted-foreground">Ціна</div>
        <div className="font-medium text-muted-foreground">Вибір</div>

        {filteredPlayers.map((player) => {
          const isSelected = selectedPlayerIds.has(player.id);
          const positionFull =
            !isSelected && (isPositionFull?.(player.position) ?? false);
          const insufficientFunds =
            !isSelected && bank !== undefined && player.price > bank;
          const isDisabled = positionFull || insufficientFunds;

          const actionLabel = isSelected
            ? `Скасувати вибір: ${player.displayName}`
            : positionFull
              ? `Усі слоти для позиції ${POSITION_BADGE_LABELS[player.position]} зайняті`
              : insufficientFunds
                ? `Недостатньо коштів у банку для ${player.displayName}`
                : `Вибрати: ${player.displayName}`;

          return (
            <div className="contents" key={player.id}>
              <span className="inline-flex items-center justify-center rounded bg-(--main-bg) px-1.5 py-0.5 text-xs font-semibold text-(--main-text)">
                {POSITION_BADGE_LABELS[player.position]}
              </span>
              <div className="truncate">
                <div className="truncate font-medium">{player.displayName}</div>
                {player.club && (
                  <div className="truncate text-xs text-muted-foreground">
                    {player.club}
                  </div>
                )}
              </div>
              <div className="tabular-nums">{player.price.toFixed(1)}</div>
              <Button
                type="button"
                variant={isSelected ? 'secondary' : 'ghost'}
                size="icon-sm"
                disabled={isDisabled}
                aria-label={actionLabel}
                title={isDisabled ? actionLabel : undefined}
                aria-pressed={isSelected}
                onClick={() => handleToggle(player)}
              >
                {isSelected ? (
                  <X aria-hidden="true" />
                ) : (
                  <Plus aria-hidden="true" />
                )}
              </Button>
            </div>
          );
        })}

        {filteredPlayers.length === 0 && (
          <div className="col-span-4 py-4 text-center text-sm text-muted-foreground">
            Гравців не знайдено
          </div>
        )}
      </div>
    </aside>
  );
}
