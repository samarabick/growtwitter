import { Dialog } from "@headlessui/react";
import {
  ArrowRightIcon,
  GithubLogoIcon,
  HeartIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";
import logo from "../../assets/logo_meowtter.png";
import mask from "../../assets/mask-logo-animation.png";
import { Link } from "react-router-dom";

interface Props {
  isWelcomeModalOpen: boolean;
  closeWelcomeModal: () => void;
  type: "newAccount" | "logged";
}

export function Welcome({
  isWelcomeModalOpen,
  closeWelcomeModal,
  type,
}: Props) {
  return (
    <>
      <Dialog open={isWelcomeModalOpen} onClose={() => closeWelcomeModal()}>
        <div className="fixed inset-0 flex flex-col place-items-center page-fade backdrop-blur-[10px]">
          <div className="fixed inset-0 h-screen w-screen grid">
            <div className="self-center justify-self-center ">
              <div className="flex flex-col items-center justify-center modal-login-n-out w-xl h-120 xxl:h-200 relative">
                <svg
                  role="img"
                  aria-label="Logo Meowtter"
                  viewBox="0 0 80 80"
                  className="w-40 mt-5"
                >
                  {/* logo */}
                  <image href={logo} height="80" width="80" />
                  <mask
                    id="atras"
                    maskUnits="userSpaceOnUse"
                    x="-50"
                    y="-50"
                    width="314"
                    height="356"
                  >
                    <rect
                      x="-20"
                      y="-20"
                      width="120"
                      height="120"
                      fill="#fff"
                    />
                    <image href={mask} x="20" y="20" width="20" height="20" />
                  </mask>
                  <g mask="url(#atras)" transform="translate(1.5 0)">
                    <g>
                      <circle
                        className="dot"
                        r="4"
                        width="5.6"
                        height="5.6"
                        fill="#F68DB3"
                      />
                    </g>
                  </g>
                  <g transform="translate(1.5 0)">
                    <path
                      className="star"
                      d="M29.7 30.4 Q30.7 36.7 36.9 38 Q30.7 39.2 29.7 45.5 Q28.7 39.2 22.5 38 Q28.7 36.7 29.7 30.4Z"
                    />
                  </g>
                </svg>
                {type === "newAccount" && (
                  <div>
                    <p className="text-cupid font-bold mt-5 text-xl">
                      Bem-vindo(a)
                    </p>
                  </div>
                )}

                <div className="flex items-center text-azalea">
                  <p className="mr-0.5">Encontre a criadora desse projeto</p>
                  <HeartIcon />
                </div>
                <div className="m-5 flex">
                  <a
                    href="https://www.linkedin.com/in/samara-bick/"
                    target="blank"
                    className="btn btn-primary flex items-center justify-center m-1"
                  >
                    <LinkedinLogoIcon />
                    Linkedin
                  </a>
                  <a
                    href="https://www.instagram.com/samarabick/"
                    target="blank"
                    className="btn btn-primary flex items-center justify-center m-1"
                  >
                    <InstagramLogoIcon />
                    Instagram
                  </a>
                  <a
                    href="https://github.com/samarabick/"
                    target="blank"
                    className="btn btn-primary flex items-center justify-center m-1"
                  >
                    <GithubLogoIcon />
                    Github
                  </a>
                </div>

                {type === "newAccount" && (
                  <div>
                    <Link
                      to="/home"
                      className="link flex items-center justify-center m-1 text-xl"
                      onClick={() => closeWelcomeModal()}
                    >
                      Ir para Meowtter
                      <ArrowRightIcon />
                    </Link>
                  </div>
                )}
                {type === "logged" && (
                  <button
                    onClick={() => closeWelcomeModal()}
                    className="text-gray-500 absolute top-3 left-5 text-xl"
                  >
                    x
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </>
  );
}
