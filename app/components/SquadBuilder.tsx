'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  useTransfersStore,
  type FantasyTeamPick,
  type Player,
} from '@/lib/stores/useTransfersStore';
import HomeSidebar from './HomeSidebar';
import MainFieldSection from './MainFieldSection';
import type { PitchFormation } from './pitch/Pitch';
import type { PitchPlayer, PlayerPosition } from './pitch/PlayerCard';

const DEFAULT_FORMATION: PitchFormation = {
  def: 4,
  mid: 4,
  fwd: 2,
};

const DEFAULT_PLAYERS: Player[] = [
  { id: 'gk-1', displayName: 'Трубін', price: 5.5, position: 'GK', club: 'ПФЛ' },
  { id: 'gk-2', displayName: 'Бущан', price: 5.0, position: 'GK', club: 'ПФЛ' },
  { id: 'def-1', displayName: 'Матвієнко', price: 5.5, position: 'DEF', club: 'ПФЛ' },
  { id: 'def-2', displayName: 'Забарний', price: 5.0, position: 'DEF', club: 'ПФЛ' },
  { id: 'def-3', displayName: 'Миколенко', price: 5.0, position: 'DEF', club: 'ПФЛ' },
  { id: 'def-4', displayName: 'Конопля', price: 4.5, position: 'DEF', club: 'ПФЛ' },
  { id: 'def-5', displayName: 'Тимчик', price: 4.5, position: 'DEF', club: 'ПФЛ' },
  { id: 'mid-1', displayName: 'Судаков', price: 7.5, position: 'MID', club: 'ПФЛ' },
  { id: 'mid-2', displayName: 'Шапаренко', price: 6.5, position: 'MID', club: 'ПФЛ' },
  { id: 'mid-3', displayName: 'Циганков', price: 7.0, position: 'MID', club: 'ПФЛ' },
  { id: 'mid-4', displayName: 'Мудрик', price: 7.0, position: 'MID', club: 'ПФЛ' },
  { id: 'mid-5', displayName: 'Бражко', price: 5.5, position: 'MID', club: 'ПФЛ' },
  { id: 'fwd-1', displayName: 'Довбик', price: 8.5, position: 'FWD', club: 'ПФЛ' },
  { id: 'fwd-2', displayName: 'Ванат', price: 7.0, position: 'FWD', club: 'ПФЛ' },
  { id: 'fwd-3', displayName: 'Яремчук', price: 6.5, position: 'FWD', club: 'ПФЛ' },
];

type SquadBuilderProps = {
  players?: Player[];
  initialPicks?: FantasyTeamPick[];
  initialBank?: number;
  formation?: PitchFormation;
};

export default function SquadBuilder({
  players = DEFAULT_PLAYERS,
  initialPicks,
  initialBank,
  formation = DEFAULT_FORMATION,
}: SquadBuilderProps) {
  const [positionFilter, setPositionFilter] = useState<PlayerPosition | 'ALL'>(
    'ALL',
  );

  const selectedPicks = useTransfersStore((state) => state.selectedPicks);
  const transfersIn = useTransfersStore((state) => state.transfersIn);
  const transfersOut = useTransfersStore((state) => state.transfersOut);
  const bank = useTransfersStore((state) => state.bank);
  const initializeSquad = useTransfersStore((state) => state.initializeSquad);
  const buyPlayer = useTransfersStore((state) => state.buyPlayer);
  const sellPlayer = useTransfersStore((state) => state.sellPlayer);
  const resetChanges = useTransfersStore((state) => state.resetChanges);

  useEffect(() => {
    if (initialPicks !== undefined || initialBank !== undefined) {
      initializeSquad(initialPicks ?? [], initialBank ?? 100.0);
    }
  }, [initialPicks, initialBank, initializeSquad]);

  const selectedPlayerIds = useMemo(
    () => new Set(selectedPicks.map((pick) => pick.player.id)),
    [selectedPicks],
  );

  const pitchPlayers: PitchPlayer[] = useMemo(
    () =>
      selectedPicks.map((pick) => ({
        id: pick.player.id,
        name: pick.player.displayName,
        position: pick.player.position,
        club: pick.player.club,
        price: pick.player.price.toFixed(1),
        points: pick.player.points,
        isCaptain: pick.isCaptain,
        isViceCaptain: pick.isViceCaptain,
      })),
    [selectedPicks],
  );

  const positionLimits: Record<PlayerPosition, number> = {
    GK: 1,
    DEF: formation.def,
    MID: formation.mid,
    FWD: formation.fwd,
  };

  function isPositionFull(position: PlayerPosition) {
    const currentCount = selectedPicks.filter(
      (pick) => pick.player.position === position,
    ).length;
    return currentCount >= positionLimits[position];
  }

  function handleToggleSidebarPlayer(player: Player) {
    if (selectedPlayerIds.has(player.id)) {
      sellPlayer(player.id);
      return;
    }

    if (isPositionFull(player.position)) {
      return;
    }

    buyPlayer(player);
  }

  function handlePitchPlayerSelect(
    player: PitchPlayer | null,
    position: PlayerPosition,
  ) {
    if (!player) {
      setPositionFilter(position);
      return;
    }

    sellPlayer(player.id);
  }

  function handleReset() {
    resetChanges();
    setPositionFilter('ALL');
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-4 px-4 py-2 md:grid-cols-[1fr_2fr]">
      <HomeSidebar
        players={players}
        selectedPlayerIds={selectedPlayerIds}
        bank={bank}
        onTogglePlayer={handleToggleSidebarPlayer}
        onReset={handleReset}
        isPositionFull={isPositionFull}
        positionFilter={positionFilter}
        onPositionFilterChange={setPositionFilter}
      />
      <MainFieldSection
        players={pitchPlayers}
        formation={formation}
        bank={bank}
        transfersInCount={transfersIn.length}
        transfersOutCount={transfersOut.length}
        onPlayerSelect={handlePitchPlayerSelect}
      />
    </div>
  );
}
