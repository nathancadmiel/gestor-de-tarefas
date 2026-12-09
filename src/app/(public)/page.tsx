"use client";

import { SubmitEvent, useState } from "react";
import Button from "../../components/Button";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Login() {
  const router = useRouter();
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  async function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    await axios
      .post("http://localhost:3000/api/login", credentials)
      .then((response) => {
        localStorage.setItem("token", response.data.accessToken);
        router.push("/tasks");
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <div className={styles.container}>
      <div className={styles.loginConteiner}>
        <header className={styles.loginHeader}>
          <h1>Gestor de Tarefas</h1>
          <p>Insira suas informações de login: </p>
        </header>

        <form
          onSubmit={(e) => handleFormSubmit(e)}
          className={styles.formContainer}
        >
          <input
            type="email"
            className={styles.input}
            placeholder="Nome de usuário"
            onChange={(e) =>
              setCredentials({
                ...credentials,
                email: e.target.value,
              })
            }
          />
          <input
            type="password"
            className={styles.input}
            onChange={(e) =>
              setCredentials({
                ...credentials,
                password: e.target.value,
              })
            }
            placeholder="Senha"
          />
          <Button size="lg" variant="primary" type="submit">
            LOGIN
          </Button>
        </form>
      </div>
    </div>
  );
}
