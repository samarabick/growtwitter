import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { getAllUsersThunk } from "../../store/user/userThunks";
import { useAppDispatch } from "../../store";
import type { Author } from "../../types";
import { CardFollowers } from "../../components/Profile/CardFollowers";

export function Explore() {
  const [text, setText] = useState("");
  const dispatch = useAppDispatch();
  const [listUsers, setListUsers] = useState<Author[]>([]);

  async function handleSearchUsers() {
    setListUsers([]);
    try {
      const users = (await dispatch(getAllUsersThunk())).payload;

      users.map((user: Author) => {
        if (user.username.includes(text)) {
          setListUsers((prev) => [...prev, user]);
        }
      });
    } catch (error) {
      console.log(error);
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
      <div className="2xl:mx-30">
        <div>
          {listUsers.length > 0 ? (
            listUsers.map((user) => <CardFollowers profile={user} />)
          ) : (
            <p>Nada por aqui</p>
          )}
        </div>
      </div>
    </>
  );
}
