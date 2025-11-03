import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/testing-library';
const fn = () => () => {};
import { GameInfo } from '../features/whac-a-mole/components/GameInfo';

const meta = {
  title: 'Molecules/GameInfo',
  component: GameInfo,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onStartGame: fn() },
} satisfies Meta<typeof GameInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GameReady: Story = {
  args: {
    gameState: {
      score: 0,
      timeLeft: 30,
      isPlaying: false,
    },
  },
};

export const GameInProgress: Story = {
  args: {
    gameState: {
      score: 12,
      timeLeft: 18,
      isPlaying: true,
    },
  },
};

export const GameEndingSoon: Story = {
  args: {
    gameState: {
      score: 25,
      timeLeft: 3,
      isPlaying: true,
    },
  },
};