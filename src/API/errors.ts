export enum ErrorCodes {
  EmailAlreadyUsed = 'EMAIL_ALREADY_USED',
  ServerError = 'SERVER_ERROR'
}

export const ErrorMessages = {
  [ErrorCodes.EmailAlreadyUsed]: 'Ya existe una cuenta con ese correo electrónico.',
  [ErrorCodes.ServerError]: 'No pudimos conectar con el servidor. Inténtalo de nuevo más tarde.'
};