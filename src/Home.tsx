  import "./styles/utility.css"
  import Logo from "./assets/icons/logo.cm.png"
  import Menu from "./assets/icons/menu.svg"
  import Close from "./assets/icons/close.svg"
  import "./styles/header.css"
  import { useEffect, useState } from "react"
  import type { FormEvent } from "react"
  import Button from "./components/Button"
  import Card from "./components/Card"
  import TestimonialCard from "./components/TestimonialCard"
  import HeroRectangleOne from "./assets/images/rectangleOne.png"
  import HeroRectangleTwo from "./assets/images/rectangleTwo.png"
  import "./styles/hero.css"
  import "./styles/solution.css"
  import Paint from "./assets/icons/paint.svg"
  import Livro from "./assets/icons/livro.svg"
  import Mapa from "./assets/icons/mapa.svg"
  import ProfileImageOne from "./assets/images/Foto Cliente 1.png"
  import ProfileImageTwo from "./assets/images/Foto Cliente 2.png"
  import ProfileImageThree from "./assets/images/Foto Cliente 3.png"
  import Star from "./assets/images/Star.png"
  import StarOuter from "./assets/images/StarOuter.png"
  import "./styles/testimonials.css"
  import Check from "./assets/images/Check.png"
  import "./styles/pricing.css"
  import "./styles/contact.css"
  import "./styles/footer.css"
  import Instagram from "./assets/icons/instagram.png"
  import Facebook from "./assets/icons/facebook.png"
  import Youtube from "./assets/icons/youtube.png"


  export default function Home() {

        const [showMobileMenu, setShowMobileMenu] = useState(false);
        const [email, setEmail] = useState("");
        const [message, setMessage] = useState("");

        useEffect(() => {
            const html = document.querySelector("html");
            if (html) {
                html.style.overflow = showMobileMenu ? "hidden" : "auto";
            }
        }, [showMobileMenu]);

      async function sendContactEmail(event: FormEvent<HTMLFormElement>) {
          event.preventDefault();
          try {
            const response = await fetch("/api/send-email", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email,
                message,
              }),
            });

            const body = await response.json().catch(() => ({}));

            if (!response.ok) {
              throw new Error(body.error ?? "Erro ao enviar mensagem");

            }
            setEmail("");
            setMessage("");
              } catch (error) {
          if (error instanceof Error) {
              alert(error.message);
          } else {
              alert("Não foi possível enviar sua mensagem.");
            }
          }
        }
        return (
          <>

            <header className="container py-sm">

              <nav className="flex items-center justify-between py-base">

                <img src={Logo} alt="Logo" width={220} height={80} />

                <div className="desktop-only">

                  <ul className="flex gap-1">

                    <li>
                      <a href="#">Home</a>
                    </li>

                    <li>
                      <a href="#solution">Soluções</a>
                    </li>

                    <li>
                      <a href="#testimonials">Depoimentos</a>
                    </li>

                    <li>
                      <a href="#pricing">Preços</a>
                    </li>

                    <li>
                      <a href="#contact">Contato</a>
                    </li>

                  </ul>
                </div>

                <div className="desktop-only">
                  <div className="flex items-center">
                    <a className="reverse-color ml-lg" href="">Login</a>
                    <Button text="Cadastre-se" />
                  </div>
                </div>

                <div className="mobile-menu">

                  {showMobileMenu ?
                    <div className="mobile-menu-content">
                      <div className="container flex">
                        <ul>
                          <li>
                            <a href="#">Home</a>
                          </li>

                          <li>
                            <a href="#solution">Soluções</a>
                          </li>

                          <li>
                            <a href="#testimonials">Depoimentos</a>
                          </li>

                          <li>
                            <a href="#pricing">Preços</a>
                          </li>

                          <li>
                            <a href="#contact">Contato</a>
                          </li>

                          <li>
                            <a className="reverse-color" href="#">Login</a>
                          </li>
                        </ul>

                        <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper">
                          <img src={Close} alt="ícone fechar menu" width={24} height={24} />
                        </span>

                      </div>
                    </div>
                    :
                    <span onClick={() => setShowMobileMenu(!showMobileMenu)} className="btn-wrapper" >
                      <img src={Menu} alt="ícone menu" width={24} height={24} />
                    </span>
                  }
                </div>
              </nav>
            </header>
            <section id= "hero">

              <span className="desktop-only">

                  <img src={HeroRectangleTwo} alt="Retangulo um tela inicial" />
              </span>
              <img src={HeroRectangleOne} alt="Retangulo dois tela inicial" />

            <div className="container content">

                <p className="desktop-only">
                    Seu espaço para sentir, criar e se expressar
                </p>
                <h1>Transforme suas emoções em arte!</h1>
                <p>Descubra novas formas de expressar seus sentimentos, explorar sua criatividade e encontrar momentos de acolhimento com o CriativaMente.
                </p>

                <div className="flex gap-1">

                    <span><Button text="Cadastre-se" /></span>

                    <span className="desktop-only">
                        <Button text="Veja mais" secondary />
                    </span>
                </div>
            </div>
      </section>

                  <section className="container" id= "solution">
                    <header>
                      <span>
                          <h2>Nossos diferenciais</h2>
                          <span className="desktop-only">
                            <h2>Um espaço para criar, sentir e se descobrir</h2>
                          </span>
                      </span>
                        <p>
                            O <strong>CriativaMente </strong> une arte, escrita e autoconhecimento em uma experiência acolhedora.
                            Explore diferentes formas de expressão, descubra novas maneiras de compreender seus sentimentos e encontre atividades que façam sentido para você.
                        </p>
                    </header>

                    <section className="even-columns">
                  <Card
                      icon={Paint}
                      title="Arte e Criatividade"
                      description="Explore desenhos, cores e atividades criativas para expressar seus sentimentos de um jeito único. Descubra novas formas de criar, solte sua imaginação e transforme suas emoções em arte de maneira leve, livre e especial."
                  />

                  <Card
                      icon={Livro}
                      title="Escrita Emocional"
                      description="Registre seus pensamentos, coloque sentimentos em palavras e dê espaço às suas reflexões. Escreva sobre suas experiências, organize suas ideias e descubra como a escrita pode ajudar você a compreender melhor aquilo que sente em diferentes momentos da vida."
                  />

                  <Card
                      icon={Mapa}
                      title="Mapa das Emoções"
                      description="Identifique seus sentimentos, explore suas emoções e descubra mais sobre seu mundo interior. Reconheça o que acontece dentro de você, reflita sobre suas experiências e desenvolva uma percepção maior de si mesmo por meio de uma jornada de autoconhecimento."
                  />
                    </section>
                  </section>

                  <section id="testimonials">
                  <header>
                      <span>
                          <p className="desktop-only">
                              Histórias que inspiram
                          </p>
                          <h2>Cada sentimento importa!</h2>
                      </span>
                      <p>
                          Cada pessoa tem uma história, sentimentos e desafios diferentes.
                          O <strong>CriativaMente </strong> nasceu para oferecer um espaço de acolhimento,
                          criatividade e expressão, onde cada pessoa pode transformar
                          suas emoções em arte. Conheça diferentes perspectivas e formas
                          de vivenciar essa experiência.
                      </p>
                  </header>

                  <section className="carousel">
                    <div className="carousel-content">

                    <TestimonialCard
                        image={ProfileImageOne}
                        text="Adorei a proposta! Às vezes a gente precisa parar um pouco e olhar para si mesma. As atividades são uma forma leve de expressar o que estou sentindo."
                        stars={5}
                        name="Lara Martins"
                        occupation="ESTUDANTE DE PSICOLOGIA"
                        starIcon={Star}
                        starOuterIcon={StarOuter}
                    />

                    <TestimonialCard
                        image={ProfileImageTwo}
                        text="Gostei bastante da ideia! Minha rotina é corrida e ter um espaço para relaxar, sair um pouco dos estudos e fazer algo diferente é muito bom."
                        stars={4}
                        name="Rafael Costa"
                        occupation="ESTUDANTE DE DIREITO"
                        starIcon={Star}
                        starOuterIcon={StarOuter}
                    />

                    <TestimonialCard
                        image={ProfileImageThree}
                        text="Com a correria do dia a dia, quase nunca sobra tempo para mim. Gostei da ideia de ter um momento para desacelerar e cuidar um pouquinho de mim mesma."
                        stars={5}
                        name="Mariana Oliveira"
                        occupation="MÃE E EMPREENDEDORA"
                        starIcon={Star}
                        starOuterIcon={StarOuter}
                    />

                    {/* Repetição dos cartões para o carrossel */}

                    <TestimonialCard
                        image={ProfileImageOne}
                        text="Adorei a proposta! Às vezes a gente precisa parar um pouco e olhar para si mesma. As atividades são uma forma leve de expressar o que estou sentindo."
                        stars={5}
                        name="Lara Martins"
                        occupation="ESTUDANTE DE PSICOLOGIA"
                        starIcon={Star}
                        starOuterIcon={StarOuter}
                    />

                    <TestimonialCard
                        image={ProfileImageTwo}
                        text="Gostei bastante da ideia! Minha rotina é corrida e ter um espaço para relaxar, sair um pouco dos estudos e fazer algo diferente é muito bom."
                        stars={4}
                        name="Rafael Costa"
                        occupation="ESTUDANTE DE DIREITO"
                        starIcon={Star}
                        starOuterIcon={StarOuter}
                    />

                    <TestimonialCard
                        image={ProfileImageThree}
                        text="Com a correria do dia a dia, quase nunca sobra tempo para mim. Gostei da ideia de ter um momento para desacelerar e cuidar um pouquinho de mim mesma."
                        stars={5}
                        name="Mariana Oliveira"
                        occupation="MÃE E EMPREENDEDORA"
                        starIcon={Star}
                        starOuterIcon={StarOuter}              
                    />

                      </div>
                  </section>                
            </section>


  <section id="pricing" className="container">

    <header>
      <p className="desktop-only">Planos e preços</p>
      <h2>Aproveite todos os benefícios do Cria+</h2>
    </header>

    <section className="even-columns gap-1.5">

      <div className="pricing-card">
        <span className="plan">
          <h3>Básico</h3>
          <p>Baixe o app e comece agora mesmo.</p>
        </span>
        <h2>Grátis</h2>
        <Button text="Baixar agora" secondary key="free"/>
        <span className="hr" />
        <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>Com anúncios</p>
        </span>
      <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>Acesso a atividades artísticas</p>
        </span>
      </div>

      <div className="pricing-card premium">
        <span className="bonus">
          <p>1º SEMANA GRATUITA</p>
        </span>
        <span className="plan">
          <h3>Premium</h3>
          <p>Para quem precisa de uma marmita diária, muito saborosa.</p>
        </span>

        <span className="price">
          <h2>R$ 19,90</h2>
          <p>/mês</p>
        </span>

        <Button text="Experimente de graça" />
        <span className="hr" />

        <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>Sem anúncios</p>
        </span>
        <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>+150 desenhos para colorir</p>
        </span>
        <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>Meditação Guiada inclusa</p>
        </span>
      </div>

      <div className="pricing-card">
        <span className="plan">
          <h3>Pro</h3>
          <p>Uma forma leve de explorar suas emoções e expressá-las por meio da arte.</p>
        </span>

        <span className="price">
          <h2>R$ 29,90</h2>
          <p>/mês</p>
        </span>

        <Button text="Experimente de graça" secondary />

        <span className="hr" />
        <span className="features">

          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>Sem anúncios</p>
        </span>

      <span className="features">
          <img src={Check} alt="ícone check" width={24} height={24} />
          <p>+3000 desenhos para colorir</p>
        </span>
      </div>

    </section>
  </section>
           <section className="container" id= "contact">
                    <header>
                      <span>
                          <h2>Envie sua dúvida</h2>
                          <span className="desktop-only">
                            <h2>Entre e contato conosco</h2>
                          </span>
                      </span>
                     <p>
                           Tem alguma dúvida, sugestão ou gostaria de saber mais sobre o CriativaMente? Estamos aqui para ouvir você! 🎨
                        </p>      
                    </header>

                    <form onSubmit={sendContactEmail}>
                      <input
                      type="email"
                      placeholder="Seu Melhor Email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                      />

                      <textarea name="message" id="message"
                         placeholder="Digite sua mensagem..."
                         value={message}
                         onChange={(event) => setMessage(event.target.value)}
                         required
                      />
                    <div className="contact-button">
                    <Button text="Enviar" />
                   </div>
                </form>
           </section> 

            <footer id="footer">
              <div className="container footer-content">

                <div className="footer-social">
                  <img src={Logo} alt="Logo CriativaMente" width={220} />
                  <div className="footer-icons">
                    <a href="#" aria-label="Instagram">
                      <img src={Instagram} alt="Instagram" />
                    </a>
                    <a href="#" aria-label="Facebook">
                      <img src={Facebook} alt="Facebook" />
                    </a>
                    <a href="#" aria-label="YouTube">
                      <img src={Youtube} alt="YouTube" />
                    </a>
                  </div>
                </div>

                <div className="footer-column">
                  <h3>Empresa</h3>
                  <a href="#solution">Sobre nós</a>
                  <a href="#testimonials">Depoimentos</a>
                  <a href="#contact">Contato</a>
                </div>

                <div className="footer-column">
                  <h3>Funcionalidades</h3>
                  <a href="#solution">Arte e Criatividade</a>
                  <a href="#solution">Escrita Emocional</a>
                  <a href="#solution">Mapa das Emoções</a>
                </div>

                <div className="footer-column">
                  <h3>Recursos</h3>
                  <a href="#pricing">Planos e preços</a>
                  <a href="#contact">Central de ajuda</a>
                  <a href="#contact">Fale conosco</a>
                </div>

              </div>

              <div className="footer-bottom">
                <p>© 2026 CriativaMente. Todos os direitos reservados.</p>
              </div>
            </footer>

          </>
        )
      }