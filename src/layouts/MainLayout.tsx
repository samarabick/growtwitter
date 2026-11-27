import { Link, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/index";
import { useLogout } from "../components/Log/logout";
import { useState } from "react";
import { NewTweetModal } from "../components/Tweet/Modais/NewTweetModal";
import { NewTweet } from "../components/Tweet/NewTweet";
import {
  HouseIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import meowtter2 from "../assets/meowtter_2.png";
import { LoginLoadScreen } from "../components/Log/LoginLoadScreen";
import { Cats } from "../components/Explore/Cats";
// import { FindTheCreatorModal } from "./FindTheCreatorModal.tsx";
import { Welcome } from "../components/Log/Welcome";

export function MainLayout() {
  const userLogged = useAppSelector((state) => state.user.user);

  // Estado do modal de novo tweet
  const [isNewTweetModalOpen, setIsNewTweetModalOpen] = useState(false);

  function closeNewTweetModal() {
    setIsNewTweetModalOpen(false);
  }

  // Estado do loading
  const [isLoading, setIsLoading] = useState(false);
  const logout = useLogout();

  // Função para sair
  function handleLogout() {
    setIsLoading(true);

    //settimeout para deixar a animação de deslogar acontecer
    // pois na API não há função para logout
    setTimeout(() => {
      logout();
    }, 600);
  }

  const location = useLocation().pathname;

  // Estado do modal "Conheça a criadora";
  const [isFindTheCreatorModalOpen, setIsFindTheCreatorModal] = useState(false);

  // Fechar modal "Conheça a criadora"

  function closeFindTheCreatorModal() {
    setIsFindTheCreatorModal(false);
  }

  return (
    <>
      <div className="grid sm:grid-cols-[200px_minmax(0,1fr)] md:grid-cols-[250px_minmax(0,1fr)250px] 2xl:grid-cols-[300px_minmax(0,1fr)_300px] lg:mx-20 2xl:mx-50">
        <aside className="sm:h-screen sm:sticky sm:top-0 sm:pl-2 text-xl relative border border-tututu rounded-4xl bg-tututu2 grid shadow-md">
          <div className="mt-10 px-4">
            <div>
              <img src={meowtter2} alt="" />
            </div>
            {/* Link para Página Inicial  */}
            <div className="pt-2">
              {location === "/home" ? (
                <Link to="/home">
                  <HouseIcon
                    weight="fill"
                    className="inline size-4.5 text-cupid fill-current"
                  />
                  <p className="inline align-middle text-cupid font-semibold">
                    Página inicial
                  </p>
                </Link>
              ) : (
                <Link to="/home">
                  <HouseIcon className="inline size-4.5" />
                  <p className="inline align-middle">Página inicial</p>
                </Link>
              )}
            </div>

            {/* Link para Página Explorar  */}
            <div>
              {location === "/explore" ? (
                <Link to="/explore">
                  <MagnifyingGlassIcon
                    weight="fill"
                    className="inline size-4.5 text-cupid fill-current"
                  />{" "}
                  <p className="inline align-middle text-cupid font-semibold">
                    Explorar
                  </p>
                </Link>
              ) : (
                <Link to="/explore">
                  <MagnifyingGlassIcon className="inline size-4.5" />{" "}
                  <p className="inline align-middle">Explorar</p>
                </Link>
              )}
            </div>
            <div>
              {location === `/profile/${userLogged.id}` ? (
                <Link to={`/profile/${userLogged.id}`}>
                  <UserIcon
                    weight="fill"
                    className="inline size-4.5 text-cupid fill-current"
                  />
                  <p className="inline align-middle text-cupid font-semibold">
                    Perfil
                  </p>
                </Link>
              ) : (
                <Link to={`/profile/${userLogged.id}`}>
                  <UserIcon className="inline size-4.5" />
                  <p className="inline align-middle">Perfil</p>
                </Link>
              )}
            </div>
            {/* Botão de novo Tweet */}
            <div className="grid mt-3">
              <button
                className="btn btn-primary text-white mt-1 "
                onClick={() => setIsNewTweetModalOpen(true)}
              >
                Tweetar
              </button>
            </div>
          </div>
          <div className="sm:absolute sm:bottom-10 hover:bg-cupid/20 transition duration-200 text-cupid justify-self-center btn border-gray-300">
            <Menu>
              <MenuButton className="flex">
                <img
                  src={userLogged.image}
                  alt=""
                  className="mainLayout-profile-pic img-profile mx-1"
                />
                <span>@</span>
                {userLogged.username}
              </MenuButton>
              <MenuItems anchor="top">
                <div className="rounded-4xl btn-confirm px-2 text-white">
                  <MenuItem>
                    <button
                      className="block mb-5"
                      onClick={() => handleLogout()}
                    >
                      Sair
                    </button>
                  </MenuItem>
                </div>
              </MenuItems>
            </Menu>
          </div>
          {/* Modal de novo tweet  */}
          <NewTweetModal
            isNewTweetModalOpen={isNewTweetModalOpen}
            closeNewTweetModal={closeNewTweetModal}
            type={location}
          />
        </aside>
        <div className="border border-tututu rounded-4xl bg-tututu2 flex flex-col shadow-md">
          {/* Novo tweet  */}
          {location === "/home" && (
            <div className="not-xl:hidden self-center py-5 ">
              <NewTweet
                closeNewTweetModal={closeNewTweetModal}
                type={location}
              />
            </div>
          )}
          <div>
            <Outlet />
          </div>
        </div>
        <aside className="not-md:hidden md:h-screen md:sticky md:top-0 pt-5 border border-tututu rounded-4xl bg-tututu2 shadow-md">
          <h1 className="text-xl text-cupid font-bold flex justify-center border-b border-tututu pb-2">
            Tendências da casa
          </h1>
          <div>
            <Cats />
          </div>
          <div className="grid">
            <button
              className="justify-center text-shine text-bold absolute bottom-5 right-10 2xl:right-15"
              onClick={() => setIsFindTheCreatorModal(true)}
            >
              Conheça a criadora ♡
            </button>
          </div>
        </aside>
        {/* Modal de carregamento logout */}
        {isLoading && <LoginLoadScreen type="logout" />}
        {/* Modal de Conheça a criadora */}
        {isFindTheCreatorModalOpen && (
          <Welcome
            closeWelcomeModal={closeFindTheCreatorModal}
            isWelcomeModalOpen={isFindTheCreatorModalOpen}
            type="logged"
          />
        )}
      </div>
    </>
  );
}
