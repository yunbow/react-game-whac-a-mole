import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/testing-library';
const fn = () => () => {};
import { Mole } from '../features/whac-a-mole/components/Mole';

const meta = {
  title: 'Atoms/Mole',
  component: Mole,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Mole>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hidden: Story = {
  args: {
    isActive: false,
    isWhacked: false,
  },
};

export const Active: Story = {
  args: {
    isActive: true,
    isWhacked: false,
  },
};

export const Whacked: Story = {
  args: {
    isActive: false,
    isWhacked: true,
  },
};