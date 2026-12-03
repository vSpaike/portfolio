import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

type BackArrowProps = {
    fallback?: string;
};

function BackArrow({ fallback = '/' }: BackArrowProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
            return;
        }

        navigate(fallback);
    };

    return (
        <button
            type="button"
            onClick={handleBack}
            aria-label={t('common.back')}
            className="back-arrow fixed left-8 top-8 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-neutral-950/75 text-neutral-100 shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
            >
                <path
                    d="M15 18l-6-6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </button>
    );
}

export default BackArrow;
