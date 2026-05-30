import Image from "next/image";

export default function Home() {
    return (
        <div>
            <div>test</div>
            <div className="lg:hidden">
                <div className="hero bg-base-200 min-h-screen">
                    <div className="hero-content text-center">
                        <div className="max-w-md">
                            <h1 className="text-3xl font-bold">
                                Désolé, Create Your CV est uniquement disponible
                                sur ordinateur
                            </h1>
                            <Image
                                src="/sad-sorry.gif"
                                alt="Picture sorry"
                                width={500}
                                height={500}
                            />
                            <p className="py-6">
                                Pour créer et personnaliser votre CV, veuillez
                                utiliser un ordinateur. Nous vous remercions de
                                votre compréhension (Une version mobile sera
                                bientôt disponible).
                            </p>
                            {/* <button className="btn btn-primary">Get Started</button> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
