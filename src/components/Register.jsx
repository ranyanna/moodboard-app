import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import AuthShell from "./AuthShell";
import Field from "./Field";
import Button from "./Button";
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage";

function Register({ onSwitchScreen }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  function handleRegister(e) {
    e.preventDefault();

    if (
      name === "" ||
      email === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      setError("Preencha todos os campos");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    setIsRegistering(true);

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        setError("");
      })
      .catch((err) => {
        console.error("Registration error:", err.message);
        setError(getAuthErrorMessage(err, "Erro ao criar conta"));
      })
      .finally(() => {
        setIsRegistering(false);
      });
  }

  return (
    <AuthShell
      page="nº 02 — criar conta"
      titleTop="Crie seu"
      lead="Comece um espaço só seu para guardar imagens, ideias e referências."
      error={error}
      switchText="Já tem uma conta?"
      switchLabel="Quero entrar"
      onSwitch={onSwitchScreen}
      onSubmit={handleRegister}
    >
      <Field
        label="Nome"
        type="text"
        placeholder="Digite seu nome"
        autoComplete="name"
        value={name}
        disabled={isRegistering}
        onChange={(e) => setName(e.target.value)}
      />
      <Field
        label="Email"
        type="email"
        placeholder="voce@email.com"
        autoComplete="email"
        value={email}
        disabled={isRegistering}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Field
        label="Senha"
        type="password"
        placeholder="Digite sua senha"
        autoComplete="new-password"
        value={password}
        disabled={isRegistering}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Field
        label="Confirmar senha"
        type="password"
        placeholder="Confirme sua senha"
        autoComplete="new-password"
        value={confirmPassword}
        disabled={isRegistering}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <Button type="submit" fullWidth disabled={isRegistering}>
        {isRegistering ? "Criando conta..." : "Cadastrar"}
      </Button>
    </AuthShell>
  );
}

export default Register;
