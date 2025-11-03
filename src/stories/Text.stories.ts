import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '../components/Text';

const meta = {
  title: 'Atoms/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['title', 'score', 'time', 'body'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    children: 'もぐらたたきゲーム',
    variant: 'title',
  },
};

export const Score: Story = {
  args: {
    children: 'スコア: 15',
    variant: 'score',
  },
};

export const Time: Story = {
  args: {
    children: '残り時間: 25秒',
    variant: 'time',
  },
};

export const Body: Story = {
  args: {
    children: '普通のテキストです',
    variant: 'body',
  },
};