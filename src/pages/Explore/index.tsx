import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { getAllUsersThunk } from "../../store/profile/profileThunks";
import { useAppDispatch } from "../../store";
import type { Author } from "../../types";
import { CardFollowers } from "../../components/Profile/CardFollowers";
import { Zoomies } from "ldrs/react";
import { SearchValidationModal } from "./SearchValidationModal";

export function Explore() {
  // Variáveis
  const dispatch = useAppDispatch();
  // const loggedUser = useAppSelector((state) => state.user.user);

  // Controla o conteúdo do campo de texto
  const [text, setText] = useState("");
  // Lista de usuários que se encaixam na pesquisa
  const [listSearchUsers, setListSearchUsers] = useState<Author[]>([]);

  // Lista de todos os usuários da API
  const [listAllUsers, setListAllUsers] = useState<Author[]>([]);

  // Lista dos 5 últimos usuários cadastrados na API
  const [lastFiveUsers, setLastFiveUsers] = useState<Author[]>([]);
  // Estado do loading de pesquisa
  const [isSearchProfileLoading, setIsSearchProfileLoading] = useState(false);

  // Estado da busca dos últimos 5 usuários criados
  const [loadingLastFive, setLoadingLastFive] = useState(true);

  // Estado do modal de mínimo de pesquisa
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Função para fechar modal de mínimo de pesquisa

  function closeSearchModal() {
    setIsSearchModalOpen(false);
  }

  // Busca a lista total de usuários da API e já faz slice dos últimos 5 registrados para exibir na tela
  useEffect(() => {
    async function getAllUsers() {
      const users = (await dispatch(getAllUsersThunk())).payload;
      setListAllUsers(users);
      const lastFive = users.slice(-5).reverse();
      setLastFiveUsers(lastFive);
      setLoadingLastFive(false);
    }
    getAllUsers();
  }, []);

  async function handleSearchUsers() {
    setListSearchUsers([]);
    if (text.length < 3) {
      setIsSearchModalOpen(true);
    } else {
      try {
        setIsSearchProfileLoading(true);
        listAllUsers.map((user: Author) => {
          if (user.username.toLowerCase().includes(text.toLowerCase())) {
            setListSearchUsers((prev) => [...prev, user]);
          }
        });
      } catch (error) {
        console.log(error);
      } finally {
        setIsSearchProfileLoading(false);
      }
    }
  }

  return (
    <>
      <div className="flex items-center 2xl:mx-30" id="search">
        <MagnifyingGlassIcon className="size-4.5 text-cupid" />
        <input
          type="text"
          className="m-2 pl-2 p-1 input-primary"
          placeholder="Pesquisar usuário"
          title="Pesquise pelo @username"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearchUsers();
              setText("");
            }
          }}
        />
      </div>
      <div>
        {isSearchProfileLoading && (
          <div className="px-3 h-3 justify-center grid">
            <Zoomies
              size="450"
              stroke="4"
              bgOpacity="0"
              speed="1.7"
              color="#0f102e"
            />
          </div>
        )}
      </div>
      <div className="2xl:mx-30">
        <div>
          {listSearchUsers.length > 0 && (
            <div>
              <div className="flex justify-between mx-5 my-2">
                <h2 className="justify-start grid text-xl ">
                  Resultados da pesquisa:
                </h2>
                <button onClick={() => setListSearchUsers([])}>Limpar</button>
              </div>

              {listSearchUsers.map((user) => (
                <CardFollowers profile={user} />
              ))}
            </div>
          )}
        </div>
        <div className="border-t border-tututu">
          <h2 className="mx-5 mt-5 mb-3 justify-start grid text-xl ">
            Siga os últimos usuários criados na plataforma:
          </h2>
          {loadingLastFive ? (
            <div className="px-3 h-3 justify-center grid">
              <Zoomies
                size="450"
                stroke="4"
                bgOpacity="0"
                speed="1.7"
                color="#0f102e"
              />
            </div>
          ) : (
            lastFiveUsers.map((user) => <CardFollowers profile={user} />)
          )}
        </div>
      </div>
      <SearchValidationModal
        isSearchModalOpen={isSearchModalOpen}
        closeSearchModal={closeSearchModal}
      />
    </>
  );
}
