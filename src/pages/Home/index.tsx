// import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Feed } from "../../components/Feed/index";
import { useAppDispatch, useAppSelector } from "../../store";
import { fetchFollowingFeedThunk } from "../../store/tweet/tweetThunks";
import { loadProfileUserLoggedThunk } from "../../store/user/userThunks";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function Home() {
  const dispatch = useAppDispatch();
  const loggedUser = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchFeed() {
      try {
        await dispatch(
          fetchFollowingFeedThunk({ loggedloggedUserToken: loggedUser.token }),
        ).unwrap();
      } catch (error) {
        toast.error(error as string);
        navigate("/");
      }
    }
    fetchFeed();
  }, []);

  useEffect(() => {
    dispatch(
      loadProfileUserLoggedThunk({
        profileOwnerId: loggedUser.id,
        loggedloggedUserToken: loggedUser.token,
      }),
    );
  }, []);

  return (
    <>
      <div>
        <Feed
          fetchFeed={() =>
            dispatch(
              fetchFollowingFeedThunk({
                loggedloggedUserToken: loggedUser.token,
              }),
            )
          }
          type="home"
        />
      </div>
    </>
  );
}
