import Image from "next/image";
import "./index.scss";
import CardAbout from "@/components/_ui/cardAbout/CardAbout";

export default function PageInstitucional() {
  return (
    <>
      <div className="pageinstitucional">
        <div className="pageinstitucional__indicador"></div>
        <div className="pageinstitucional__content">
          <h1>A Ômega é uma indústria especializada em tintas serigráficas</h1>
          <h2>
            <span>
              Produzindo esse padrão desde 2021 é referência em Pernambuco nos
              assuntos de: serigrafia e qualidade.
            </span>
          </h2>
          <h2>
            Disponibilizamos de uma qualidade de alto padrão para as estampas
            dos nossos clientes e parceiros! Assim, mantendo o padrão Ômega com
            mais cor e intensidade.
          </h2>
          <h2>
            A nossa missão é ser uma empresa que por meio da inovação,
            empenha-se no âmbito do desenvolvimento social e sustentável,
            atuando na fabricação de produtos de qualidade direcionando ao
            mercado serigráfico. Com a visão de ser reconhecida como uma empresa
            que fomente o desenvolvimento do mercado regional e no melhoramento
            do processo produtivo e ambiental.
          </h2>
        </div>
        <div className="pageinstitucional__content">
          <h1>VOCÊ SABIA?</h1>
          <h1>
            Somos do Agreste de Pernambuco e levamos mais cor e intensidade para
            todo Brasil.
          </h1>
          <div className="pageinstitucional__picture">
            <Image
              className="pageinstitucional__picture--img"
              src="/assets/images/seloOmega.png"
              width={300}
              height={300}
              alt=""
            />
            {/* <Image className='pageinstitucional__picture--logo' src='/assets/images/logo-header.png' width={200} height={200} alt=''/> */}
          </div>
        </div>
        {/* <div className="pageinstitucional__content">
          <p>Eu sou o Alfa e o Ômega, o Principio e o Fim , diz o Senhor, que é, que era e que há de vir, O Todo Poderoso. <br></br> Apocalipse 1:8</p>
        </div> */}
        <div className="pageinstitucional__about">
          <div className="pageabout">
            <CardAbout
              description="Ser uma empresa Pernambucana de tintas serigráficas de destaque no mercado nacional, por meio da inovação e produtos de alta qualidade, promovendo assim, o deesenvolvimento econômico dos envolvidos no segmento."
              src="/assets/images/about-missao.png"
              alt="sobre missão"
              title="missão"
            />
            <CardAbout
              description="Construir relacionamento nos principais Polos Têxteis.<br> Aprimoramento dos produtos e processo produtivo.<br> Promover o conhecimento serigráfico."
              src="/assets/images/about-visao.png"
              alt="sobre visão"
              title="visão"
            />
            <CardAbout
              description="Resiliência<br> Inovação<br> Foco no cliente<br> Ética<br> Trabalho em equipe"
              src="/assets/images/about-valores.png"
              alt="sobre valores"
              title="valores"
            />
          </div>
        </div>
      </div>
    </>
  );
}
