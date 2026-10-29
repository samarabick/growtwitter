import { Description, Dialog, DialogPanel } from "@headlessui/react";
import type { Tweet } from "../../../types/index";
import { ReplyTweet } from "../ReplyTweet";
import { TweetsFeed } from "../TweetFeed";

interface Props {
  tweet: Tweet;
  loggedloggedUserToken: string;
  profileOwnerId: string;
  loggedUserImage: string | undefined;
  isReplyModalOpen: boolean;
  closeReplyTweetModal: () => void;
  type: string;
}
export function ReplyTweetModal({
  tweet,
  loggedloggedUserToken,
  profileOwnerId,
  loggedUserImage,
  isReplyModalOpen,
  closeReplyTweetModal,
  type,
}: Props) {
  return (
    <>
      <Dialog
        open={isReplyModalOpen}
        onClose={() => closeReplyTweetModal()}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-blur-[2px] bg-black/10">
          <DialogPanel className="relative max-w-3xl max space-y-6 modal">
            <Description>
              <div>
                <TweetsFeed
                  tweet={tweet}
                  loggedloggedUserToken={loggedloggedUserToken}
                  profileOwnerId={profileOwnerId}
                  isNotReply={true}
                  type={type}
                />
              </div>
              <div className="my-4">
                <p className="inline">Respondendo a </p>
                <p className="inline text-cupid font-semibold">{`@${tweet.author.username}`}</p>
              </div>
              <div>
                <ReplyTweet
                  tweetId={tweet.id}
                  loggedloggedUserToken={loggedloggedUserToken}
                  loggedUserImage={loggedUserImage}
                  closeReplyTweetModal={closeReplyTweetModal}
                  profileOwnerId={profileOwnerId}
                  type={type}
                />
              </div>
            </Description>
            {/* Botão de fechar modal  */}
            <div className="flex gap-4">
              <button
                className="text-gray-500 absolute top-3 left-5 text-xl"
                onClick={() => closeReplyTweetModal()}
              >
                x
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
