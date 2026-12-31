import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import AuthShell from "./AuthShell";
import Field from "./Field";
import Button from "./Button";
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage";

function Login({ onSwitchScreen }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  function handleLogin(e) {
    e.preventDefault();

    if (email === "" || password === "") {
      setError("Preencha os campos");
      return;
    }

    setIsLoggingIn(true);

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        setError("");
      })
      .catch((err) => {
        console.error("Login error:", err.message);
        setError(getAuthErrorMessage(err, "Email ou senha incorretos."));
      })
      .finally(() => {
        setIsLoggingIn(false);
      });
  }

  return (
    <AuthShell
      page="nº 01 — entrar"
      titleTop="Volte ao"
      lead="Entre para continuar organizando as referências que inspiram você."
      error={error}
      switchText="Não tem uma conta?"
      switchLabel="Quero criar conta"
      onSwitch={onSwitchScreen}
      onSubmit={handleLogin}
    >
      <Field
        label="Email"
        type="email"
        placeholder="voce@email.com"
        autoComplete="email"
        value={email}
        disabled={isLoggingIn}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        label="Senha"
        type="password"
        placeholder="Digite sua senha"
        autoComplete="current-password"
        value={password}
        disabled={isLoggingIn}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" fullWidth disabled={isLoggingIn}>
        {isLoggingIn ? "Entrando..." : "Entrar no Moodboard"}
        <span aria-hidden="true">→</span>
      </Button>
    </AuthShell>
  );
}

export default Login;
