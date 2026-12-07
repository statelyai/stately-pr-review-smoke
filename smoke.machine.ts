import { setup } from 'xstate';

export const smokeMachine = setup({}).createMachine({
  id: 'reviewSmoke',
  initial: 'waiting',
  states: {
    waiting: { on: { START: { target: 'running' } } },
    running: { on: { FINISH: { target: 'done' } } },
    done: { type: 'final' },
  },
});
