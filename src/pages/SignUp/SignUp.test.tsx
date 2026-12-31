import { fireEvent, render, screen } from '@testing-library/react';

import { ErrorCodes, HTTPError, type API, User } from '@/API';
import { SignUp } from './SignUp';

function createUser() {
  return new User({
    name: 'Ana',
    lastName: 'García López',
    email: 'ana@example.com'
  });
}

function createSignUpMock() {
  return vi.fn<API['signUp']>().mockResolvedValue(createUser());
}

function renderSignUp(signUp = createSignUpMock()) {
  render(<SignUp api={{ signUp }} />);
  return signUp;
}

function fillForm(password = 'MiClave123', confirmation = password) {
  fireEvent.change(screen.getByLabelText('Nombre(s)'), {
    target: { value: 'Ana' }
  });
  fireEvent.change(screen.getByLabelText('Apellido(s)'), {
    target: { value: 'García López' }
  });
  fireEvent.change(screen.getByLabelText('Correo electrónico'), {
    target: { value: 'ana@example.com' }
  });
  fireEvent.change(screen.getByLabelText('Contraseña'), {
    target: { value: password }
  });
  fireEvent.change(screen.getByLabelText('Confirmar contraseña'), {
    target: { value: confirmation }
  });
}

describe('SignUp', () => {
  it('renders the required fields and password guidance', () => {
    renderSignUp();

    expect(screen.getByLabelText('Nombre(s)')).toBeRequired();
    expect(screen.getByLabelText('Apellido(s)')).toBeRequired();
    expect(screen.getByLabelText('Correo electrónico')).toBeRequired();

    const password = screen.getByLabelText('Contraseña');
    expect(password).toBeRequired();
    expect(password).toHaveAttribute('minlength', '8');
    expect(password).toHaveAccessibleDescription('Al menos 8 caracteres.');
    expect(screen.getByLabelText('Confirmar contraseña')).toBeRequired();
  });

  it('submits the signup data and shows the success message', async () => {
    const signUp = renderSignUp();
    fillForm();

    fireEvent.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Tu cuenta se creó correctamente.'
    );
    expect(signUp).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Ana',
        lastName: 'García López',
        email: 'ana@example.com',
        password: 'MiClave123'
      })
    );
  });

  it('shows a specific message when the email is already registered', async () => {
    const signUp = vi
      .fn<API['signUp']>()
      .mockRejectedValue(new HTTPError(ErrorCodes.EmailAlreadyUsed));
    renderSignUp(signUp);
    fillForm();

    fireEvent.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Ya existe una cuenta con ese correo electrónico.'
    );
  });

  it('shows the fallback message for an unrecognized server error', async () => {
    const signUp = vi
      .fn<API['signUp']>()
      .mockRejectedValue(new HTTPError('UNRECOGNIZED_ERROR' as ErrorCodes));
    renderSignUp(signUp);
    fillForm();

    fireEvent.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos conectar con el servidor. Inténtalo de nuevo más tarde.'
    );
  });

  it('does not send the form when the passwords do not match', () => {
    const signUp = renderSignUp();
    fillForm('MiClave123', 'OtraClave123');

    fireEvent.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Las contraseñas no coinciden'
    );
    expect(signUp).not.toHaveBeenCalled();
  });

  it('disables submission while the signup request is pending', async () => {
    let completeRequest!: (user: User) => void;

    const signUp = vi.fn<API['signUp']>().mockReturnValue(
      new Promise<User>((resolve) => {
        completeRequest = resolve;
      })
    );

    renderSignUp(signUp);
    fillForm();

    fireEvent.click(screen.getByRole('button', { name: 'Crear mi cuenta' }));

    const pendingButton = await screen.findByRole('button', { name: 'Creando cuenta…' });
    expect(pendingButton).toBeDisabled();
    expect(signUp).toHaveBeenCalledTimes(1);

    completeRequest(createUser());
    await expect(
      screen.findByRole('status')
    ).resolves.toHaveTextContent('Tu cuenta se creó correctamente.');
  });

  it('toggles password visibility independently for each password field', () => {
    renderSignUp();

    const password = screen.getByLabelText('Contraseña');
    const confirmation = screen.getByLabelText('Confirmar contraseña');
    const [passwordToggle, confirmationToggle] = screen.getAllByRole('button', {
      name: 'Mostrar contraseña'
    });

    expect(passwordToggle?.parentElement).toHaveClass('relative');
    expect(passwordToggle?.parentElement).toContainElement(password);

    fireEvent.click(passwordToggle!);
    expect(password).toHaveAttribute('type', 'text');
    expect(confirmation).toHaveAttribute('type', 'password');

    fireEvent.click(confirmationToggle!);
    expect(confirmation).toHaveAttribute('type', 'text');

    fireEvent.click(
      screen.getAllByRole('button', { name: 'Ocultar contraseña' })[0]!
    );
    expect(password).toHaveAttribute('type', 'password');
    expect(confirmation).toHaveAttribute('type', 'text');
  });
});
