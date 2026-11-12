import { Description, Dialog, DialogPanel } from "@headlessui/react";
import { NewTweet } from "../NewTweet";

interface Props {
  type: string;
  isNewTweetModalOpen: boolean;
  closeNewTweetModal: () => void;
}

export function NewTweetModal({
  type,
  isNewTweetModalOpen,
  closeNewTweetModal,
}: Props) {
  return (
    <>
      <Dialog
        open={isNewTweetModalOpen}
        onClose={() => closeNewTweetModal()}
        className="relative z-50"
      >
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-blur-[2px] bg-black/15">
          <DialogPanel
            transition
            className="relative max-w-3xl max space-y-6 modal duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
          >
            <Description>
              {type === "/home" ? (
                <NewTweet
                  closeNewTweetModal={closeNewTweetModal}
                  type="/home"
                />
              ) : (
                <NewTweet closeNewTweetModal={closeNewTweetModal} type={type} />
              )}
            </Description>
            {/* Botão de fechar modal  */}
            <div className="flex gap-4">
              <button
                className="text-gray-500 absolute top-3 left-5 text-xl"
                onClick={() => closeNewTweetModal()}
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
