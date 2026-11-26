import { Button, Dialog, DialogPanel, Description } from "@headlessui/react";

interface Props {
  isSearchModalOpen: boolean;
  closeSearchModal: () => void;
}

export function SearchValidationModal({
  isSearchModalOpen,
  closeSearchModal,
}: Props) {
  return (
    <>
      <div>
        <Dialog
          open={isSearchModalOpen}
          as="div"
          className="relative z-10 focus:outline-none"
          onClose={closeSearchModal}
        >
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4 backdrop-blur-[2px] bg-black/15">
              <DialogPanel
                transition
                className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 modal"
              >
                <Description className="mt-2 text-cupid">
                  Digite mais do que <strong>3 caracteres</strong> para
                  pesquisar.
                </Description>
                <div className="mt-4">
                  <Button
                    className="inline-flex items-center btn btn-cancel"
                    onClick={closeSearchModal}
                  >
                    Entendi
                  </Button>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      </div>
    </>
  );
}
