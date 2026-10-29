import { useState } from "react";
import { UnfollowModal } from "./UnfollowModal";
import type { Profile, User, UserProfile } from "../../types";
import { useAppDispatch } from "../../store";
import {
  followProfileThunk,
  unfollowProfileThunk,
} from "../../store/profile/profileThunks";
import toast from "react-hot-toast";

interface Props {
  profile: Profile;
  userLoggedProfile: UserProfile;
  userLogged: User;
}

export function FollowUnfollow({
  profile,
  userLoggedProfile,
  userLogged,
}: Props) {
  // Lista de seguindo do usuário logado
  const userFollowingArray = userLoggedProfile.following;

  // Verifica se o usuário logado segue o perfil
  const userFollow = userFollowingArray.some(
    (following: Profile) => following.id === profile.id,
  );
  const dispatch = useAppDispatch();

  // Estado do modal de unfollow
  const [isUnfollowModalOpen, setIsUnfollowModalOpen] = useState(false);

  function closeUnfollowModal() {
    setIsUnfollowModalOpen(false);
  }

  // Função para seguir
  async function handleFollowButton() {
    if (userFollow) {
      setIsUnfollowModalOpen(true);
    } else {
      try {
        await dispatch(
          followProfileThunk({
            loggedloggedUserToken: userLogged.token,
            profileOwnerId: profile.id,
            userLoggedId: userLogged.id,
          }),
        );
      } catch (error) {
        toast.error(error as string);
      }
    }
  }

  // Função para deixar de seguir
  async function confirmUnfollowModal() {
    try {
      await dispatch(
        unfollowProfileThunk({
          loggedloggedUserToken: userLogged.token,
          profileOwnerId: profile.id,
          userLoggedId: userLogged.id,
        }),
      );
    } catch (error) {
      toast.error(error as string);
    } finally {
      setIsUnfollowModalOpen(false);
    }
  }

  return (
    <>
      <div>
        {userFollow ? (
          <button className="btn group" onClick={() => handleFollowButton()}>
            <span className="group-hover:hidden">Seguindo</span>
            <span className="hidden group-hover:inline">Deixar de Seguir</span>
          </button>
        ) : (
          <button
            className="btn btn-primary text-white"
            onClick={() => handleFollowButton()}
          >
            <span>Seguir</span>
          </button>
        )}
      </div>
      <div>
        <UnfollowModal
          isUnfollowModalOpen={isUnfollowModalOpen}
          closeUnfollowModal={closeUnfollowModal}
          confirmUnfollowModal={confirmUnfollowModal}
          profileUsername={profile.username}
        />
      </div>
    </>
  );
}
