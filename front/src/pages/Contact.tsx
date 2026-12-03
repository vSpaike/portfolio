import { useRef, useState, type ComponentProps } from "react"
import HCaptcha from "@hcaptcha/react-hcaptcha"
import { useTranslation } from "react-i18next"

import Background from "../components/Background"
import BackArrow from "../components/BackArrow"
import NavBar from "../components/NavBar"

function InputMail({ label, hint }: { label: string; hint: string }){
    return(
    <div className="w-full space-y-2">
    <label className="input validator w-full rounded-xl bg-white/5 text-white border border-white/15 focus-within:border-cyan-300/60 focus-within:ring-2 focus-within:ring-cyan-300/20">
        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
            >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
        </svg>
        <input className="w-full bg-transparent text-white placeholder:text-white/45" type="email" name="email" placeholder="john.doe@example.com" aria-label={label} autoComplete="email" maxLength={254} required />
    </label><div className="validator-hint text-xs text-cyan-100/70">{hint}</div>
    </div>
    )
}


function InputValidation({ label, name, multiline = false }: { label: string; name: string; multiline?: boolean }){
    return(
        <div className="w-full space-y-2">
        {multiline ? (
            <textarea
                className="textarea validator min-h-40 w-full resize-y rounded-xl bg-white/5 text-white placeholder:text-white/45 border border-white/15 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                name={name}
                required
                placeholder={label}
                aria-label={label}
                minLength={10}
                maxLength={5000}
            />
        ) : (
            <input
                type="text"
                name={name}
                className="input validator w-full rounded-xl bg-white/5 text-white placeholder:text-white/45 border border-white/15 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                required
                placeholder={label}
                aria-label={label}
                minLength={2}
                maxLength={100}
            />
        )}
        </div>
    )
}

function Contact(){
    const { t } = useTranslation()
    const [result, setResult] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [captchaToken, setCaptchaToken] = useState("")
    const captchaRef = useRef<HCaptcha | null>(null)

    const onSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = async (event) => {
        event.preventDefault()
        const form = event.currentTarget
        if (!captchaToken) {
            setResult(t('contact.captchaRequired'))
            return
        }

        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
        if (!accessKey) {
            setResult(t('contact.notConfigured'))
            return
        }

        setIsSubmitting(true)
        setResult("")
        try {
            const formData = new FormData(event.currentTarget)
            formData.append("access_key", accessKey)
            formData.set("h-captcha-response", captchaToken)
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            })
            const data: unknown = await response.json()
            const succeeded =
                typeof data === "object" &&
                data !== null &&
                "success" in data &&
                data.success === true

            setResult(response.ok && succeeded
                ? t('contact.sent')
                : t('contact.sendFailed'))
        } catch {
            setResult(t('contact.networkError'))
        } finally {
            setIsSubmitting(false)
            form.reset()
            setCaptchaToken("")
            captchaRef.current?.resetCaptcha()
        }
    }

    return (
        <>
        <div className="relative min-h-screen">
            <Background         
            particlesInteractive={false}
            />
            <BackArrow />
            <NavBar placement="panel" />
            <div className="absolute inset-0">
            <div className="absolute inset-6 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/55 p-6 shadow-2xl backdrop-blur-md text-white">
                <h2 className="tracking-[0.13em] mb-2 text-center text-4xl font-semibold text-cyan-200/80">
                    {t('contact.title')}
                </h2>
                <p className="mb-12 text-center text-md text-white">
                    {t('contact.intro')}
                </p>
                <form className="mx-auto flex max-w-4xl flex-col gap-6" onSubmit={onSubmit}>
                    <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
                        <div className="md:w-[92%]">
                            <InputValidation label={t('contact.name')} name="name" />
                        </div>
                        <InputMail label={t('common.email')} hint={t('common.emailHint')} />
                    </div>
                    <div className="grid gap-6">
                        <InputValidation label={t('contact.subject')} name="subject" />
                        <InputValidation label={t('contact.message')} name="message" multiline />
                    </div>
                    <HCaptcha
                        ref={captchaRef}
                        sitekey="50b2fe65-b00b-4b9e-ad62-3ba471098be2"
                        reCaptchaCompat={false}
                        theme="dark"
                        onVerify={(token) => {
                            setCaptchaToken(token)
                            setResult("")
                        }}
                        onExpire={() => setCaptchaToken("")}
                        onError={() => {
                            setCaptchaToken("")
                            setResult(t('contact.captchaError'))
                        }}
                    />
                    <div className="flex justify-end">
                        <button
                            className="submit-btn btn border-cyan-300/30 bg-cyan-400/15 text-cyan-50 hover:border-cyan-200/50 hover:bg-cyan-300/25"
                            disabled={isSubmitting}
                            type="submit"
                        >
                            {isSubmitting ? t('contact.submitting') : t('contact.submit')}
                        </button>
                    </div>
                    <p className="text-center text-sm text-cyan-100/80" role="status" aria-live="polite">
                        {result}
                    </p>
                </form>
            </div>
            </div>
            </div>
        </>
    )
}


export default Contact;  