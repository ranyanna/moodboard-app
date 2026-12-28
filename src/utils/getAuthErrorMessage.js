const AUTH_ERROR_MESSAGES = {
  "auth/invalid-email": "Email inválido. Confira se digitou o endereço completo (ex: voce@email.com).",
  "auth/email-already-in-use": "Já existe uma conta com este email.",
  "auth/weak-password": "Senha fraca. Use pelo menos 8 caracteres.",
  "auth/password-does-not-meet-requirements": "A senha precisa ter pelo menos 8 caracteres.",
  "auth/network-request-failed": "Sem conexão. Verifique sua internet e tente de novo.",
  "auth/too-many-requests": "Muitas tentativas. Aguarde um pouco e tente novamente.",
  "auth/invalid-credential": "Email ou senha incorretos.",
  "auth/user-not-found": "Email ou senha incorretos.",
  "auth/wrong-password": "Email ou senha incorretos.",
};

export function getAuthErrorMessage(error, fallbackMessage) {
  return AUTH_ERROR_MESSAGES[error.code] ?? fallbackMessage;
}