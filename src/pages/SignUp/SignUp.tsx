
import { useState } from 'react';
import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Wallet
} from 'lucide-react';

import {
  ErrorCodes,
  ErrorMessages,
  HTTPError,
  type API,
  User,
  UserSchema
} from '@/API';
import { Footer, Form, PublicHeader } from '@/components';

type SignUpProps = {
  api: API;
};

export function SignUp({ api }: SignUpProps) {
  const [confirmation, setConfirmation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('error');
  const [password, setPassword] = useState('');

  async function handleSubmit(data: Record<string, unknown>) {
    if (password !== confirmation) {
      setMessageType('error');
      setMessage(
        'Las contraseñas no coinciden. Revísalas e inténtalo de nuevo.'
      );
      return;
    }

    setMessage('');
    setIsSubmitting(true);

    const user = new User(data as unknown as UserSchema);

    user.addPassword(password, confirmation);

    try {
      await api.signUp(user);

      setMessageType('success');
      setMessage('Tu cuenta se creó correctamente.');
    } catch (error: unknown) {
      setMessageType('error');

      setMessage(
        error instanceof HTTPError
          ? error.message
          : ErrorMessages[ErrorCodes.ServerError]
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className='min-h-screen bg-[#f8faf8] text-[#20372e]'>
      <PublicHeader />

      <main className='mx-auto! max-w-300! px-5! py-8! sm:px-10! sm:py-10! lg:px-16! lg:py-20!'>
        <div className='grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-20'>
          <section
            aria-labelledby='welcome-title'
            className='hidden max-w-120 lg:block'
          >
            <div className='mb-6 inline-flex items-center gap-2 rounded-full bg-[#e5f3e9] px-3 py-2 text-[10px] font-bold tracking-[0.08em] text-[#07513e] uppercase'>
              <Sparkles size={14} aria-hidden='true' /> Un buen comienzo
            </div>
            <h1
              id='welcome-title'
              className='font-display! text-[35px]! leading-tight! font-medium! tracking-[-0.03em] text-[#20372e] sm:text-[45px]!'
            >
              Tus finanzas, <br className='hidden sm:block' />
              un poquito más <span className='text-[#07513e]'>tranquilas.</span>
            </h1>
            <p className='mt-5 max-w-97.5 text-[14px] leading-7 text-[#718078]'>
              Dale a tu dinero un espacio en orden. Empieza hoy, a tu ritmo y
              sin complicaciones.
            </p>

            <div className='mt-9 space-y-5'>
              <div className='flex items-center gap-3'>
                <span className='grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#dcefe3] text-[#07513e]'>
                  <Wallet size={19} aria-hidden='true' />
                </span>
                <div>
                  <p className='text-[13px] font-bold'>Todo en un solo lugar</p>
                  <p className='mt-1 text-xs text-[#718078]'>
                    Tus carteras y movimientos, siempre a la mano.
                  </p>
                </div>
              </div>
              <div className='flex items-center gap-3'>
                <span className='grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#e4f1f8] text-[#285c67]'>
                  <HeartHandshake size={19} aria-hidden='true' />
                </span>
                <div>
                  <p className='text-[13px] font-bold'>
                    Compartir también es más fácil
                  </p>
                  <p className='mt-1 text-xs text-[#718078]'>
                    Organiza las cuentas con quienes te rodean.
                  </p>
                </div>
              </div>
            </div>

            <div className='mt-10 flex max-w-97.5 gap-3 rounded-lg bg-[#fbf3d4] p-5'>
              <Sparkles
                className='mt-0.5 shrink-0 text-[#07513e]'
                size={17}
                aria-hidden='true'
              />
              <div>
                <p className='text-xs font-bold'>
                  Un poquito hoy. Más tranquilidad mañana.
                </p>
                <p className='mt-2 text-[11px] leading-5 text-[#718078]'>
                  Tu futuro también cuenta.
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby='signup-title'
            className='order-first mx-auto w-full max-w-[480px] rounded-lg border border-[#e1e8e2] bg-white p-6 shadow-[0_8px_30px_rgba(27,61,44,0.04)] sm:p-10 lg:order-last lg:mx-0 lg:max-w-none'
          >
            <Form onSubmit={handleSubmit}>
              <Form.Header
                id='signup-title'
                icon={<Wallet size={21} aria-hidden='true' />}
                title='Crea tu cuenta'
                subtitle='Tu tranquilidad financiera empieza aquí.'
              />
              <Form.Input.Text
                htmlFor='name'
                label='Nombre(s)'
                autoComplete='given-name'
                placeholder='Tu nombre'
                required
              />
              <Form.Input.Text
                htmlFor='lastName'
                label='Apellido(s)'
                autoComplete='family-name'
                placeholder='Tus apellidos'
                required
              />
              <Form.Input.Email required />
              <Form.Input.Password
                placeholder='Crea una contraseña'
                minLength={8}
                value={password}
                hint='Al menos 8 caracteres.'
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage('');
                }}
              />
              <Form.Input.Password
                htmlFor='confirmation'
                label='Confirmar contraseña'
                placeholder='Repite tu contraseña'
                minLength={8}
                value={confirmation}
                onChange={(event) => {
                  setConfirmation(event.target.value);
                  setMessage('');
                }}
              />
              {message && (
                <p
                  role={messageType === 'error' ? 'alert' : 'status'}
                  className={`rounded-md px-4 py-3 text-xs leading-5 ${
                    messageType === 'success'
                      ? 'bg-[#e5f3e9] text-[#07513e]'
                      : 'bg-[#fbf3d4] text-[#604d1c]'
                  }`}
                >
                  {message}
                </p>
              )}
              <Form.Submit disabled={isSubmitting}>
                {isSubmitting ? 'Creando cuenta…' : 'Crear mi cuenta'}
                {!isSubmitting && <ArrowRight size={16} aria-hidden='true' />}
              </Form.Submit>
              <Form.Footer>
                <ShieldCheck
                  size={15}
                  className='text-[#07513e]'
                  aria-hidden='true'
                />{' '}
                Un espacio pensado para ti y tu tranquilidad.
              </Form.Footer>
            </Form>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
