import { useAppSelector } from "../../store";
import { useEffect } from "react";
import { type Tweet } from "../../types/index";
import { TweetsFeed } from "../Tweet/TweetFeed";
import { useNavigate, useParams } from "react-router-dom";
import { Zoomies } from "ldrs/react";

interface Props {
  fetchFeed: () => Promise<unknown>;
  type: "home" | "profile";
}

export function Feed({ fetchFeed, type }: Props) {
  // Variáveis
  const loggedUser = useAppSelector((state) => state.user.user);
  const params = useParams();
  const profileOwnerId = params.id!;
  const isFeedLoading = useAppSelector((state) => state.feed.isFeedLoading);
  const navigate = useNavigate();

  // Busca o feed

  // fetchFeed é fetchFollowingFeedThunk() na página Home
  // e
  // fetchProfileFeedThunk() na página Profile

  useEffect(() => {
    fetchFeed();
  }, [loggedUser.token, profileOwnerId]);

  // Redireciona para tela de login quando o loggedUserToken for vazio
  useEffect(() => {
    if (loggedUser.token === "") {
      navigate("/");
    }
  }, [loggedUser.token]);

  // Indica se deve chamar a lista de tweets de home ou profile da store

  const tweetsList = useAppSelector((state) => {
    if (type === "home") {
      return state.feed.home;
    } else {
      return state.feed.profile;
    }
  });

  return (
    <>
      <div>
        {isFeedLoading ? (
          <div className="px-3 h-3 justify-center grid">
            <Zoomies
              size="450"
              stroke="4"
              bgOpacity="0"
              speed="1.7"
              color="#0f102e"
            />
          </div>
        ) : tweetsList.length > 0 ? (
          tweetsList.map((tweet: Tweet) => (
            <>
              <div className="shadow-b-md border-t border-tututu ">
                <TweetsFeed
                  tweet={tweet}
                  loggedloggedUserToken={loggedUser.token}
                  profileOwnerId={profileOwnerId}
                  isNotReply={true}
                  type={type}
                />
              </div>
            </>
          ))
        ) : (
          <p>Nenhum tweet</p>
        )}
      </div>
    </>
  );
}
