import styles from "./page.module.css";

export default function Login() {
  return (
    <div className={styles.container}>
      <div>
      <header>
        <h1>Gestor de Tarefas</h1>
        <p>Insira suas informações de login: </p>
      </header>

      <form action="">
        <input type="Login" />
        <input type="Senha" />
        <button>Entrar</button>
      </form>
    </div>
    </div>
    

  );
}
