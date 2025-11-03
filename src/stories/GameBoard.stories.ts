import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/testing-library';
const fn = () => () => {};
import { GameBoard } from '../features/whac-a-mole/components/GameBoard';

const meta = {
  title: 'Molecules/GameBoard',
  component: GameBoard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onMoleClick: fn() },
} satisfies Meta<typeof GameBoard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllMolesHidden: Story = {
  args: {
    moles: Array(9).fill({
      isActive: false,
      isWhacked: false,
    }),
  },
};

export const SomeMolesActive: Story = {
  args: {
    moles: [
      { isActive: false, isWhacked: false },
      { isActive: true, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: true, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: true, isWhacked: false },
    ],
  },
};

export const MixedStates: Story = {
  args: {
    moles: [
      { isActive: false, isWhacked: false },
      { isActive: true, isWhacked: false },
      { isActive: false, isWhacked: true },
      { isActive: true, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: false, isWhacked: true },
      { isActive: true, isWhacked: false },
      { isActive: false, isWhacked: false },
      { isActive: false, isWhacked: false },
    ],
  },
};