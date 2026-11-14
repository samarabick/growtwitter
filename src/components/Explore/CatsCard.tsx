import type { Cats } from "../../types";

export function CatsCard({ id, activities, image, name }: Cats) {
  function randomActivity() {
    const indice = Math.floor(Math.random() * activities.length);
    return activities[indice];
  }
  return (
    <>
      <div key={id} className="border-b border-tututu p-2">
        <div className="flex">
          <img
            src={image}
            alt="foto de perfil do gato"
            className="img-profile tweet-profile-pic inline"
          />
          <p className="px-2 font-bold self-center">{name}</p>
        </div>

        <p className="p-1 ">{randomActivity()}</p>
      </div>
    </>
  );
}
