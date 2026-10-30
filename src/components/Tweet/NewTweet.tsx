import { useState } from "react";
// import { type CreateTweetProps } from "../../store/tweet/tweetService";
import { useAppDispatch, useAppSelector } from "../../store";
import { createTweetThunk } from "../../store/tweet/tweetThunks";
import { Zoomies } from "ldrs/react";
import "ldrs/react/Zoomies.css";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

interface Props {
  type: string;
  closeNewTweetModal: () => void;
}

export function NewTweet({ closeNewTweetModal, type }: Props) {
  // Variáveis
  const [text, setText] = useState("");
  const userLogged = useAppSelector((state) => state.user.user);
  const params = useParams();
  const userProfileId = params.id!;
  const dispatch = useAppDispatch();

  // Estado do loading ao postar um novo Tweet
  const [isLoading, setIsLoading] = useState(false);

  async function handleCreateNewTweet() {
    try {
      setIsLoading(true);
      await dispatch(
        createTweetThunk({
          contentTweet: text,
          loggedUserToken: userLogged.token,
          userId: userProfileId,
          type: type,
        }),
      ).unwrap();

      setText("");
      closeNewTweetModal();
      setIsLoading(false);
    } catch (error) {
      toast.error(error as string);
    }
  }

  return (
    <>
      {/* Loading do novo Tweet  */}
      {isLoading ? (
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
        <div className="px-3 h-3 justify-center grid"></div>
      )}

      <div className="flex">
        <div className="mx-2">
          <img
            src={userLogged.image}
            alt=""
            className="tweet-profile-pic img-profile inline"
          />
        </div>

        <textarea
          className="px-3 py-2 resize-none w-110 2xl:w-150"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="O que está acontecendo?"
        />
      </div>
      <div className="flex justify-self-end justify-end w-110 2xl:w-150 mt-1">
        <button
          className="btn btn-primary text-white mt-1"
          onClick={() => handleCreateNewTweet()}
        >
          Tweetar
        </button>
      </div>
    </>
  );
}
