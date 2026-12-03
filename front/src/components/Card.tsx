import { useTranslation } from "react-i18next";

type CardElement = {
    img: string;
    alt_img?: string;
    img_button: string;
    description: string;
    title: string;
    list_badge: string[];
    button_link: string;
    button_enable?: boolean;
}

function Card(elements: CardElement) {
    const { t } = useTranslation();
    const actionButtonClass = "btn border border-slate-300 bg-white text-slate-900";

    const badges = elements.list_badge.map((badge, index) =>
        <div
            key={`${badge}-${index}`}
            className="badge badge-sm gap-2 border border-white/15 bg-base-300/40 px-3 text-base-content/80 backdrop-blur-md shadow-[0_0_16px_rgba(148,163,184,0.18)]">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-200/80" />
            {badge}
        </div>
    )
    
    return (
        
        <div className="card relative min-h-[34rem] w-full overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-slate-900/60 via-slate-950/45 to-black/55 text-base-100 shadow-[0_10px_45px_rgba(15,23,42,0.65)] backdrop-blur-xl transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/15 hover:shadow-[0_12px_48px_rgba(15,23,42,0.7)]">
                <div className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-cyan-300/10 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-indigo-300/10 blur-3xl" />
                <figure className="relative h-56 overflow-hidden border-b border-white/10">
                    <img
                    src={elements.img}
                    alt={elements.alt_img}
                    className="h-full w-full object-cover brightness-85 contrast-115 saturate-75 hue-rotate-15" />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/55 via-slate-950/10 to-cyan-200/10" />
                </figure>
                <div className="card-body relative gap-4">
                    <h2 className="card-title min-h-14 items-start text-xl leading-snug font-semibold tracking-wide text-slate-100"> {elements.title} </h2>
                        <p className="rounded-2xl border border-white/12 bg-slate-950/35 p-4 text-base leading-relaxed text-slate-200/90 shadow-inner shadow-black/20">
                            {elements.description}
                        </p>
                        <div className="card-actions justify-start gap-2 flex-wrap">
                            {badges}
                        </div>
                    <div className="card-actions justify-end" >
                        {elements.button_enable ? (
                            <a
                                href={elements.button_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${actionButtonClass} rounded-xl hover:bg-slate-100`}
                            >
                                <img src={elements.img_button} alt="" className="h-5 w-5 object-contain" />
                            </a>
                            ) : (
                            <button
                                type="button"
                                disabled
                                className={`${actionButtonClass} cursor-not-allowed rounded-xl opacity-50 hover:bg-white`}
                                aria-label={t('common.unavailableLink')}
                            >
                                <img src={elements.img_button} alt="" className="h-5 w-5 object-contain" />
                            </button>
                            )}
                    </div>
                </div>
            </div>
    )
}

export default Card;
