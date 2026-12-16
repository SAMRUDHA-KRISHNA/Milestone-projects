
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AddTask from './components/addtask';

test('AddTask component should render', () => {
  render(
    <MemoryRouter>
      <AddTask addTask={() => {}} />
    </MemoryRouter>
  );

  const heading = screen.getByRole('heading', {
    name: /task manager app/i
  });

  expect(heading).toBeTruthy();
});
