import { useAppSelector } from "../../store";
import type { Author } from "../../types";

interface Props {
  profileId: string;
}

export function FollowYouTag({ profileId }: Props) {
  const userLoggedProfile = useAppSelector((state) => state.user.profileUser);

  const userLoggedFollowersList: Author[] = userLoggedProfile.followers;

  const userIsFollowing = userLoggedFollowersList.some((follower) => {
    return follower.id === profileId;
  });

  return (
    <>
      <div>
        {userIsFollowing && (
          <>
            <p className="select-none text-azalea border rounded-3xl m-1 px-1 text-sm bg-tututu2">
              Segue Você
            </p>
          </>
        )}
      </div>
    </>
  );
}
