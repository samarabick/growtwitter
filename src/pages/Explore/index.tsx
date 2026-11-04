import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { getAllUsersThunk } from "../../store/user/userThunks";
import { useAppDispatch } from "../../store";
import type { Profile } from "../../types";

export function Explore() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();
  const [listUsers, setListUsers] = useState([]);

  async function handleSearchUsers() {
    const users = await dispatch(getAllUsersThunk());
    const listAllUsers: Profile[] = users.payload;

    listAllUsers.map((user) => {
      if (user.username.includes(text)) {
        setListUsers((prev) => ({
          ...prev,
          user,
        }));
      }
    });
    // Preciso terminar a lógica de buscar um usuário
    listUsers.map((item) => console.log(item));
  }

  return (
    <>
      <div className="flex items-center 2xl:mx-30" id="search">
        <MagnifyingGlassIcon className="size-4.5 text-cupid" />
        <input
          type="text"
          className="m-2 pl-2 p-1 input-primary"
          placeholder="Pesquisar"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearchUsers();
            }
          }}
        />
      </div>
      <div className="2xl:mx-30">
        <p>Assunto sobre Esportes</p>
        <p>Assunto do Momento</p>
        <p>Assunto sobre Música</p>
        <p>Assunto sobre Filmes e Cinema</p>
        <p>Assunto sobre Entretenimento</p>
      </div>
    </>
  );
}
