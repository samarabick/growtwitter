import { Description, Dialog, DialogPanel } from "@headlessui/react";
import type { Tweet } from "../../../types/index";
import { ReplyTweet } from "../ReplyTweet";
import { TweetsFeed } from "../TweetFeed";

interface Props {
  tweet: Tweet;
  loggedUserToken: string;
  profileOwnerId: string;
  loggedUserImage: string | undefined;
  isReplyModalOpen: boolean;
  closeReplyTweetModal: () => void;
  type: string;
}
export function ReplyTweetModal({
  tweet,
  loggedUserToken,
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
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-blur-[2px] bg-black/15">
          <DialogPanel
            transition
            className="relative max-w-3xl max space-y-6 modal duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
          >
            <Description>
              <div>
                <TweetsFeed
                  tweet={tweet}
                  loggedUserToken={loggedUserToken}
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
                  loggedUserToken={loggedUserToken}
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
