import img_SelfHosted from "../assets/projects/logo_proj/self_hosted.png"
import img_MultiAgent from "../assets/projects/logo_proj/multi_agent.png"
import img_SpacePortfolio from "../assets/projects/logo_proj/space_portfolio.jpg"
import img_dApp from "../assets/projects/logo_proj/ethereum_dapp.png"

import img_Button_Github from "../assets/projects/btn/img_Button_Github.svg"
import img_Button_damy from "../assets/projects/btn/img_Button_Damy.svg"

import Background from "../components/Background"
import BackArrow from "../components/BackArrow"
import NavBar from "../components/NavBar"
import Card from "../components/Card"
import { useTranslation } from "react-i18next"

function Projects(){
    const { t } = useTranslation()

    return (
        <div className="relative min-h-screen ">
            <Background 
            particlesInteractive={false}
            />
            <BackArrow />
            <NavBar placement="panel" />
            <div className="absolute inset-0">
            <div className="absolute inset-6 backdrop-blur-sm border border-white/10 rounded-xl shadow-xl overflow-y-auto p-6
            ">
                <h2 className="flex justify-center text-4xl font-semibold tracking-[0.13em] text-cyan-200/80 mb-2">{t('projects.title')}</h2>
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-20 p-6 sm:p-10 lg:grid-cols-2">
                    <Card 
                        img={img_SelfHosted}
                        img_button={img_Button_damy}
                        description={t('projects.platformDescription')}
                        title={t('projects.platformTitle')}
                        list_badge={['React (Typescript)','Tailwind CSS', "Javascript", "Vite.js","Docker (Swarm)","PostgreSQL", "Pipeline CI/CD"]}
                        button_link="damy"
                        button_enable={false}
                    />
                    
                    <Card 
                        img={img_MultiAgent}
                        img_button={img_Button_Github}
                        description={t('projects.agentsDescription')}
                        title={t('projects.agentsTitle')}
                        list_badge={["Python (Langraph, LangChain)", "n8n"]}
                        button_link="https://github.com/vSpaike/multi-agents-pentest"
                        button_enable={true}
                    />

                    <Card 
                        img={img_SpacePortfolio}
                        img_button={img_Button_Github}
                        description={t('projects.portfolioDescription')}
                        title={t('projects.portfolioTitle')}
                        list_badge={['React (Typescript)','Tailwind CSS', "Vite.js","Docker"]}
                        button_link="https://github.com/vSpaike/portfolio"
                        button_enable={true}
                    />

                    <Card 
                        img={img_dApp}
                        alt_img={t('projects.blockchainAlt')}
                        img_button={img_Button_Github}
                        description={t('projects.todoDescription')}
                        title={t('projects.todoTitle')}
                        list_badge={['Solidity','React (Typescript)','Tailwind CSS', "Vite.js"]}
                        button_link="https://github.com/vSpaike/blockchain-todo-list"
                        button_enable={true}
                    />
                </div>
            </div>
            </div>
        </div>
    )
}
export default Projects;
