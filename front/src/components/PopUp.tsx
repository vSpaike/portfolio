import { useEffect, useRef, useState } from 'react';
import { Popup } from 'reactjs-popup';
import { useTranslation } from 'react-i18next';
import profileImage from '../assets/sid.png';

type PopUpProps = {
    isOpen: boolean;
    onClose: () => void;
};

function PopUp({ isOpen, onClose }: PopUpProps) {
    const { t } = useTranslation();
    const [isClosing, setIsClosing] = useState(false);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!isOpen) {
            setIsClosing(false);
        }

        return () => {
            if (closeTimerRef.current) {
                clearTimeout(closeTimerRef.current);
            }
        };
    }, [isOpen]);

    const closePopup = () => {
        if (isClosing) {
            return;
        }

        setIsClosing(true);
        closeTimerRef.current = setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 180);
    };

    return (
        <Popup
            open={isOpen}
            modal
            position="center center"
            closeOnDocumentClick
            closeOnEscape
            onClose={closePopup}
            overlayStyle={{
                background: 'transparent',
                zIndex: 40,
            }}
            contentStyle={{
                width: 'min(28rem, calc(100vw - 2rem))',
                maxWidth: '28rem',
                maxHeight: 'calc(100vh - 2rem)',
                padding: 0,
                border: 'none',
                borderRadius: '1.5rem',
                background: 'transparent',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.35)',
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="home-popup-title"
                className={`popup-panel relative max-h-[calc(100vh-2rem)] overflow-y-auto rounded-2xl border border-white/10 bg-neutral-900/95 text-neutral-100 ${isClosing ? 'popup-panel-exit' : 'popup-panel-enter'}`}
            >
                <div className="relative px-6 py-5">
                    <div className="flex items-center gap-8">
                        <div className="h-28 w-25 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-neutral-800">
                            <img
                                src={profileImage}
                                alt={t('popup.profileAlt')}
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <h2 id="home-popup-title" className="text-3xl font-semibold tracking-wide text-neutral-100">
                            {t('popup.title')}
                        </h2>
                    </div>
                    <p className="mt-5 w-full text-base leading-relaxed text-neutral-300">
                        {t('popup.description')}
                    </p>
                </div>
                <div className="relative flex justify-center pb-6">
                    <button
                        type="button"
                        onClick={closePopup}
                        aria-label={t('popup.close')}
                        className="rounded-full border border-white/15 bg-slate-800/70 px-6 py-2 text-sm font-medium text-slate-100 shadow-none transition-colors hover:border-white/25 hover:bg-slate-700"
                    >
                        {t('popup.close')}
                    </button>
                </div>
            </div>
        </Popup>
    );
}

export default PopUp;