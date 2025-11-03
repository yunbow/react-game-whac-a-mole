import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/testing-library';
const fn = () => () => {};
import { HoleWithMole } from '../features/whac-a-mole/components/HoleWithMole';

const meta = {
  title: 'Molecules/HoleWithMole',
  component: HoleWithMole,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onMoleClick: fn() },
} satisfies Meta<typeof HoleWithMole>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MoleHidden: Story = {
  args: {
    holeId: 0,
    mole: {
      isActive: false,
      isWhacked: false,
    },
  },
};

export const MoleActive: Story = {
  args: {
    holeId: 0,
    mole: {
      isActive: true,
      isWhacked: false,
    },
  },
};

export const MoleWhacked: Story = {
  args: {
    holeId: 0,
    mole: {
      isActive: false,
      isWhacked: true,
    },
  },
};