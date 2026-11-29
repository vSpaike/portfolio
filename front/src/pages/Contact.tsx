import Background from "../components/Background"
import BackArrow from "../components/BackArrow"
import NavBar from "../components/NavBar"

function InputMail(){
    return(
    <div className="w-full space-y-2">
    <label className="input validator w-full bg-white/5 text-white border border-white/15 focus-within:border-cyan-300/60 focus-within:ring-2 focus-within:ring-cyan-300/20">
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
        <input className="w-full bg-transparent text-white placeholder:text-white/45" type="email" placeholder="john.doe@example.com" required />
    </label><div className="validator-hint text-xs text-cyan-100/70">Enter valid email address</div>
    </div>
    )
}


function InputValidation({ typeInput }: {typeInput: string}){
    const min = 3
    const max = 30
    const isTextArea = typeInput === "Texte"
    return(
        <div className="w-full space-y-2">
        {isTextArea ? (
            <textarea
                className="textarea validator min-h-40 w-full resize-y bg-white/5 text-white placeholder:text-white/45 border border-white/15 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20"
                required
                placeholder={typeInput}
                minLength={min}
                maxLength={max}
                title="Only letters, numbers or dash"
            />
        ) : (
            <input type="text" className="input validator w-full bg-white/5 text-white placeholder:text-white/45 border border-white/15 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/20" required placeholder={typeInput}
                pattern="[A-Za-z][A-Za-z0-9\-]*" minLength={min} maxLength={max} title="Only letters, numbers or dash" />
        )}
        {!isTextArea && (
            <p className="validator-hint text-xs text-cyan-100/70">
                Must be {min} to {max} characters
                <br/>containing only letters, numbers or dash
            </p>
        )}
        </div>
    )
}

function Contact(){
    return (
        <>
        <div className="relative min-h-screen">
            <Background         
            particlesInteractive={false}
            />
            <BackArrow />
            <NavBar placement="panel" />
            <div className="absolute inset-6 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/55 p-6 shadow-2xl backdrop-blur-md text-white">
                <h2 className="mb-2 text-center text-2xl font-semibold tracking-tight text-white">
                    Contact
                </h2>
                <p className="mb-7 text-center text-md text-white">
                    Si vous souhaitez m'envoyer un message : 
                </p>
                <form className="mx-auto flex max-w-4xl flex-col gap-6">
                    <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
                        <div className="md:w-[92%]">
                            <InputValidation typeInput="Nom" />
                        </div>
                        <InputMail />
                    </div>
                    <div className="grid gap-6">
                        <InputValidation typeInput="Sujet" />
                        <InputValidation typeInput="Texte" />
                    </div>
                    <div className="flex justify-end">
                        <button
                            className="submit-btn btn border-cyan-300/30 bg-cyan-400/15 text-cyan-50 hover:border-cyan-200/50 hover:bg-cyan-300/25"
                            disabled={false}
                            type="submit"
                        >
                            Valider
                        </button>
                    </div>
                </form>
                </div>
            </div>
        </>
    )
}


export default Contact;  