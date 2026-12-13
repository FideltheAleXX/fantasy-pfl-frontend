import { create } from 'zustand';
import type { PlayerPosition } from '@/app/components/pitch/PlayerCard';

export interface Player {
  id: string;
  displayName: string;
  position: PlayerPosition;
  price: number;
  club?: string;
  points?: number;
}

export interface FantasyTeamPick {
  player: Player;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
}

export interface TransfersStore {
  currentPicks: FantasyTeamPick[]; // Исходный состав с бэкенда
  selectedPicks: FantasyTeamPick[]; // Состав в процессе редактирования
  transfersIn: Player[]; // Кого покупаем
  transfersOut: Player[]; // Кого продали
  bank: number; // Оставшиеся средства
  initialBank: number; // Исходный банк для resetChanges

  initializeSquad: (picks: FantasyTeamPick[], bank: number) => void;
  sellPlayer: (playerId: string) => void;
  buyPlayer: (player: Player) => void;
  resetChanges: () => void;
}

const DEFAULT_INITIAL_BANK = 100.0;

function roundBudget(value: number): number {
  return Math.round(value * 10) / 10;
}

export const useTransfersStore = create<TransfersStore>((set) => ({
  currentPicks: [],
  selectedPicks: [],
  transfersIn: [],
  transfersOut: [],
  bank: DEFAULT_INITIAL_BANK,
  initialBank: DEFAULT_INITIAL_BANK,

  initializeSquad: (picks, bank) =>
    set({
      currentPicks: picks,
      selectedPicks: picks,
      bank: roundBudget(bank),
      initialBank: roundBudget(bank),
      transfersIn: [],
      transfersOut: [],
    }),

  sellPlayer: (playerId) =>
    set((state) => {
      const targetPick = state.selectedPicks.find(
        (pick) => pick.player.id === playerId,
      );
      if (!targetPick) {
        return state;
      }

      const soldPlayer = targetPick.player;
      const wasBoughtInSession = state.transfersIn.some(
        (player) => player.id === playerId,
      );

      return {
        selectedPicks: state.selectedPicks.filter(
          (pick) => pick.player.id !== playerId,
        ),
        bank: roundBudget(state.bank + soldPlayer.price),
        transfersIn: wasBoughtInSession
          ? state.transfersIn.filter((player) => player.id !== playerId)
          : state.transfersIn,
        transfersOut: wasBoughtInSession
          ? state.transfersOut
          : state.transfersOut.some((player) => player.id === playerId)
            ? state.transfersOut
            : [...state.transfersOut, soldPlayer],
      };
    }),

  buyPlayer: (player) =>
    set((state) => {
      const alreadyInSquad = state.selectedPicks.some(
        (pick) => pick.player.id === player.id,
      );
      if (alreadyInSquad) {
        return state;
      }

      if (roundBudget(state.bank - player.price) < 0) {
        return state;
      }

      const wasSoldInSession = state.transfersOut.some(
        (item) => item.id === player.id,
      );

      return {
        selectedPicks: [...state.selectedPicks, { player }],
        bank: roundBudget(state.bank - player.price),
        transfersOut: wasSoldInSession
          ? state.transfersOut.filter((item) => item.id !== player.id)
          : state.transfersOut,
        transfersIn: wasSoldInSession
          ? state.transfersIn
          : state.transfersIn.some((item) => item.id === player.id)
            ? state.transfersIn
            : [...state.transfersIn, player],
      };
    }),

  resetChanges: () =>
    set((state) => ({
      selectedPicks: [...state.currentPicks],
      bank: state.initialBank,
      transfersIn: [],
      transfersOut: [],
    })),
}));
