import type { Meta, StoryObj } from '@storybook/react';
// import { fn } from '@storybook/testing-library';
const fn = () => () => {};
import { Button } from '../components/Button';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
    },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'ゲームスタート',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    children: 'リセット',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: {
    children: 'ゲーム中...',
    disabled: true,
  },
};