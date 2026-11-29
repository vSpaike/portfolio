import img_Portfolio from "../assets/projects/logo_proj/portfolio_img.jpg"
import img_Button_Github from "../assets/projects/btn/img_Button_Github.svg"
import img_Button_damy from "../assets/projects/btn/img_Button_Damy.svg"

import Background from "../components/Background"
import BackArrow from "../components/BackArrow"
import NavBar from "../components/NavBar"
import Card from "../components/Card"
import Transition from "../components/Transition"

function Projects(){
    return (
        <div className="relative min-h-screen ">
            <Background 
            particlesInteractive={false}
            />
            <BackArrow />
            <NavBar placement="panel" />
            <Transition className="absolute inset-0">
            <div className="absolute inset-6 backdrop-blur-sm border border-white/10 rounded-xl shadow-xl overflow-y-auto p-6
            ">
                <h2 className="flex justify-center text-4xl font-semibold tracking-[0.13em] text-cyan-200/80 mb-2">Mes projets</h2>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-20 p-6 sm:p-10 lg:grid-cols-2">
                    <Card 
                        img={img_Portfolio}
                        img_button={img_Button_damy}
                        description="Développement d'une plateforme web basée sur une architecture microservices, déployée 
                        sur une infrastructure auto-hébergée conçue de zéro avec des pipelines CI/CD pour en garantir la scalabilité."
                        title="Conception d’une plateforme web et mise en place d'une infrastructure auto-hébergée"
                        list_badge={['React (Typescript)','Tailwind CSS', "Javascript", "Vite.js","Docker (Swarm)","PostgreSQL", "Pipeline CI/CD"]}
                        button_link="https://github.com/vSpaike/multi-agents-pentest"
                        button_enable={false}
                    />
                    
                    <Card 
                        img={img_Portfolio}
                        img_button={img_Button_Github}
                        description="Prototypage en équipe d'agents autonomes destinés à assister les pentesters dans leurs 
                        audits. Comparaison de deux approches techniques : une orchestration via n8n conteneurisé et un 
                        développement sous LangGraph."
                        title="Multi-Agent pentest"
                        list_badge={["Python (Langraph, LangChain)", "n8n"]}
                        button_link="https://github.com/vSpaike/multi-agents-pentest"
                        button_enable={true}
                    />

                    <Card 
                        img={img_Portfolio}
                        img_button={img_Button_Github}
                        description="Site personnel conçu pour présenter mes projets et compétences techniques."
                        title="Portfolio"
                        list_badge={['React (Typescript)','Tailwind CSS', "Vite.js","Docker"]}
                        button_link="https://github.com/vSpaike/portfolio"
                        button_enable={true}
                    />

                    <Card 
                        img={img_Portfolio}
                        alt_img="Blockchain"
                        img_button={img_Button_Github}
                        description="Développement d'une liste de tâches décentralisée sur la blockchain Ethereum via Truffle, intégrant des smart contracts où chaque interaction nécessite une transaction en cryptomonnaie."
                        title="Application décentralisée (dApp) – Todo List"
                        list_badge={['Solidity','React (Typescript)','Tailwind CSS', "Vite.js"]}
                        button_link="https://github.com/vSpaike/blockchain-todo-list"
                        button_enable={true}
                    />
                </div>
            </div>
            </Transition>
        </div>       
    )
}
export default Projects;
