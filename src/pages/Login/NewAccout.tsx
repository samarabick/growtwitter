import { useEffect, useState } from "react";
import meowtter2 from "../../assets/meowtter_2.png";
import { Link } from "react-router-dom";
import {
  sendPhotoToCloudinary,
  type CreateNewAccount,
} from "../../store/user/userService";
import { createNewAccount } from "../../store/user/userThunks";
import { useAppDispatch, useAppSelector } from "../../store";
import { LoginLoadScreen } from "../../components/Log/LoginLoadScreen";
import toast from "react-hot-toast";
import { Welcome } from "./Welcome";
import { followProfileThunk } from "../../store/profile/profileThunks";
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
interface NewUser {
  name: string;
  username: string;
  password: string;
  imageUrl?: string;
  confirmPassword: string;
}

export function NewAccount() {
  const dispatch = useAppDispatch();

  const [newUser, setNewUser] = useState<NewUser>({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  // Estado do loading
  const [isLoading, setIsLoading] = useState(false);

  // Estado do formulário (se já foi enviado pelo menos 1 vez)
  const [sentForm, setSentForm] = useState(false);

  // Estado de uso do username
  const [usingUsername, setUsingUsername] = useState(false);

  // Estado do password (show/hidden)
  const [hiddenPassword, setHiddenPassword] = useState(true);

  // Estado do confirmPassword (show/hidden)
  const [hiddenConfirmPassword, setHiddenConfirmPassword] = useState(true);

  // Estado do modal de Welcome
  const isWelcomeModal = useAppSelector((state) => state.user.isWelcomeModal);

  // Estado da foto
  const [photo, setPhoto] = useState<File | null>(null);

  // Função para pegar a foto

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      setPhoto(file);
    }
  }

  // Função para criar a nova conta
  async function handleCreate({ name, username, password }: CreateNewAccount) {
    setSentForm(true);
    if (newUser.password === newUser.confirmPassword) {
      try {
        let imageUrl = "";
        if (photo != null) {
          imageUrl = await sendPhotoToCloudinary(photo);
        }
        setIsLoading(true);
        await dispatch(
          createNewAccount({
            name: name,
            username: username,
            password: password,
            imageUrl: imageUrl,
          }),
        ).unwrap();
      } catch (error) {
        toast.error(error as string);
        if (error === "Nome de usuário já está em uso") {
          setUsingUsername(true);
        }
      } finally {
        setIsLoading(false);
      }
    }
  }

  // Usuário criado
  const userCreated = useAppSelector((state) => state.user.user);

  // Função para seguir meu perfil automaticamente quando a nova conta for criada
  useEffect(() => {
    async function followSamara() {
      await dispatch(
        followProfileThunk({
          loggedUserToken: userCreated.token,
          profileOwnerId: "5323bed9-6289-41c3-9e28-f03213bbdeeb",
          userLoggedId: userCreated.id,
        }),
      );
    }
    followSamara();
  }, [userCreated]);

  return (
    <>
      <div className="h-screen w-screen grid pb-1">
        <div className="justify-self-center modal-login-n-out self-center">
          <div className="grid m-10">
            <img
              src={meowtter2}
              alt=""
              className="max-w-70 justify-center self-center"
            />
          </div>
          <div className="register-layout">
            <h2 className="font-bold text-cupid text-2xl justify-self-center">
              Crie sua nova conta
            </h2>
          </div>

          <div className="register-layout">
            <label htmlFor="name">Nome</label>

            <input
              type="text"
              required
              minLength={3}
              id="name"
              value={newUser?.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              placeholder="Nome"
              className={
                sentForm
                  ? newUser.name.length < 3
                    ? "p-1 pl-2 input-error"
                    : "p-1 pl-2 input-primary"
                  : "p-1 pl-2 input-primary"
              }
            />
            {sentForm && newUser.name.length < 3 && (
              <span className="text-sm text-[#ff0062]">
                *Digite pelo menos 3 caracteres
              </span>
            )}
          </div>
          <div className="register-layout">
            <label htmlFor="username">Usuário</label>
            <input
              type="text"
              required
              minLength={3}
              id="username"
              value={newUser?.username}
              onChange={(e) => {
                setNewUser({ ...newUser, username: e.target.value });
                setUsingUsername(false);
              }}
              placeholder="Usuário"
              className={
                sentForm
                  ? newUser.username.length < 3
                    ? "p-1 pl-2 input-error"
                    : "p-1 pl-2 input-primary"
                  : "p-1 pl-2 input-primary"
              }
            />
            {sentForm && newUser.username.length < 3 && (
              <span className="text-sm text-[#ff0062]">
                *Digite pelo menos 3 caracteres
              </span>
            )}
            {sentForm && usingUsername && (
              <span className="text-sm text-[#ff0062]">
                *Usuário já está em uso
              </span>
            )}
          </div>
          <div className="register-layout relative">
            <label htmlFor="password">Senha</label>

            <input
              type={hiddenPassword ? "password" : "text"}
              required
              minLength={5}
              id="password"
              value={newUser?.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              placeholder="Senha"
              className={
                sentForm
                  ? newUser.password.length < 5
                    ? "p-1 pl-2 input-error "
                    : "p-1 pl-2 input-primary "
                  : "p-1 pl-2 input-primary "
              }
            />
            <button onClick={() => setHiddenPassword(!hiddenPassword)}>
              {hiddenPassword ? (
                <EyeSlashIcon className="text-cupid password" />
              ) : (
                <EyeIcon className="text-cupid password" />
              )}
            </button>

            {sentForm && newUser.password.length < 5 && (
              <span className="text-sm text-[#ff0062]">
                *Digite pelo menos 5 caracteres
              </span>
            )}
          </div>
          <div className="register-layout relative">
            <label htmlFor="password">Confirme a senha</label>
            <input
              type={hiddenConfirmPassword ? "password" : "text"}
              required
              minLength={5}
              id="confirmPassword"
              value={newUser?.confirmPassword}
              onChange={(e) =>
                setNewUser({ ...newUser, confirmPassword: e.target.value })
              }
              placeholder="Confirme a senha"
              className={
                sentForm
                  ? newUser.confirmPassword != newUser.password
                    ? "p-1 pl-2 input-error"
                    : "p-1 pl-2 input-primary"
                  : "p-1 pl-2 input-primary"
              }
            />
            <button
              onClick={() => setHiddenConfirmPassword(!hiddenConfirmPassword)}
            >
              {hiddenConfirmPassword ? (
                <EyeSlashIcon className="text-cupid password" />
              ) : (
                <EyeIcon className="text-cupid password" />
              )}
            </button>
            {sentForm && newUser.confirmPassword != newUser.password && (
              <span className="text-sm text-[#ff0062]">
                As senhas precisam estar iguais
              </span>
            )}
          </div>
          <div className="register-layout">
            <label htmlFor="image">Foto de Perfil</label>
            <input
              type="file"
              accept="image/*"
              id="image"
              value={newUser?.imageUrl}
              onChange={handleImage}
              placeholder="Foto de perfil"
              className="p-1 pl-2 input-primary"
            />
          </div>
          <div className="register-layout">
            <button
              onClick={() =>
                handleCreate({
                  name: newUser.name,
                  username: newUser.username,
                  password: newUser.password,
                  imageUrl: newUser.imageUrl,
                })
              }
              className="m-3 btn btn-primary"
            >
              Criar
            </button>
          </div>

          <div className="register-layout">
            <Link to="/" className="link justify-self-center">
              Voltar ao login
            </Link>
          </div>
        </div>
      </div>
      {isLoading && <LoginLoadScreen type="newAccount" />}
      <div>{isWelcomeModal && <Welcome />}</div>
    </>
  );
}
