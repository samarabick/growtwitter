import { TailChase } from "ldrs/react";
import "ldrs/react/TailChase.css";

import logo from "../../assets/logo_meowtter.png";
import type { Loading } from "../../types";

interface Props {
  type: Loading;
}

export function LoginLoadScreen({ type }: Props) {
  return (
    <>
      <div className="fixed inset-0 h-screen w-screen backdrop-blur-[2px] grid">
        <div className="self-center justify-self-center">
          <div className="relative modal-login-n-out w-md h-80">
            <div className="absolute inset-0 m-auto justify-self-center self-center">
              <TailChase size="150" speed="1.75" color="#F68DB3"></TailChase>
              <img
                src={logo}
                alt=""
                className="absolute inset-0 m-auto justify-self-center w-15"
              />
            </div>
            <div className="grid">
              {type === "login" ? (
                <p className="absolute justify-self-center bottom-10 text-azalea text-xl">
                  Entrando...
                </p>
              ) : type === "newAccount" ? (
                <p className="absolute justify-self-center bottom-10 text-azalea text-xl">
                  Criando conta...
                </p>
              ) : (
                <p className="absolute justify-self-center bottom-10 text-azalea text-xl">
                  Saindo...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
