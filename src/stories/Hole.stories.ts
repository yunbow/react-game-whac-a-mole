import type { Meta, StoryObj } from '@storybook/react';
import { Hole } from '../features/whac-a-mole/components/Hole';

const meta = {
  title: 'Atoms/Hole',
  component: Hole,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Hole>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  args: {
    children: null,
  },
};

export const WithContent: Story = {
  args: {
    children: 'コンテンツ',
  },
};