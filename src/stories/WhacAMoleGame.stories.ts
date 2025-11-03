import type { Meta, StoryObj } from '@storybook/react';
import { WhacAMoleGame } from '../features/whac-a-mole/WhacAMoleGame';

const meta = {
  title: 'Organisms/WhacAMoleGame',
  component: WhacAMoleGame,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof WhacAMoleGame>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};