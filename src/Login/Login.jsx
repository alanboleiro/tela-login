import React from "react";
import { useState } from "react";
import "./Login.css";
import { FaUser, FaLock } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [texto, setTexto] = useState("");
  const [visivel, setVisivel] = useState(false);

  function btnSubmit(e) {
    e.preventDefault();
    setTexto(
      `Login efetuado com sucesso!\nSeu email é: ${email}!\nSua senha é: ${password}!`,
    );
  }

  function clickInfoPassword() {
    alert("Precisa se lembrar da sua senha!");
  }
  function clickInfoRegister() {
    alert("Você se registrou!");
  }

  return (
    <div className="ContainerFlex">
      <div className="Container">
        <h1>Acesse o sistema</h1>
        <div className="Form-container">
          <form onSubmit={btnSubmit}>
            <div className="Input-container">
              <div className="Input-email">
                <input
                  type="email"
                  placeholder="E-mail"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <p>
                  <FaUser />
                </p>
              </div>
              <div className="Input-password">
                <input
                  type="password"
                  placeholder="Senha"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <p>
                  <FaLock />
                </p>
              </div>
            </div>

            <div className="Remember-password">
              <div className="Input-check">
                <input type="checkbox" />
              </div>
              <div>
                <p>Lembre de mim</p>
              </div>
            </div>
            <div className="Password-reload">
              <a href="#" onClick={clickInfoPassword}>
                Esqueceu sua senha?
              </a>
            </div>
            <div className="Btn-submit">
              <button type="submit" onClick={() => setVisivel(!visivel)}>
                Entrar
              </button>
            </div>
          </form>
        </div>
        <div className="Register">
          <p>
            Não tem uma conta?{" "}
            <a href="#" onClick={clickInfoRegister}>
              Registrar
            </a>
          </p>
        </div>
        {visivel && (
          <div className="Hidden">
            <p>{texto}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
