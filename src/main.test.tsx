import { act, screen } from '@testing-library/react';

describe('Application startup', () => {
  it('renders the signup form on the root route', async () => {
    window.history.replaceState(null, '', '/');

    const root = document.createElement('div');
    root.id = 'root';
    document.body.appendChild(root);

    try {
      await act(
        async () => { await import('./main'); }
      );

      expect(
        screen.getByRole('heading', { name: 'Crea tu cuenta' })
      ).toBeInTheDocument();
      expect(
        screen.queryByLabelText('Navegación principal')
      ).not.toBeInTheDocument();
    } finally {
      root.remove();
    }
  });
});
