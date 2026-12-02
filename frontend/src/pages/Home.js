import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebook, FaYoutube, FaTiktok } from "react-icons/fa";

const HomeContainer = styled.div`
  padding-top: 0;
`;

const HeroSection = styled.section`
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  color: #fff;
`;

const HeroSlide = styled.div`
  position: absolute;
  inset: 0;
  background-image: url(${(p) => p.$src});
  background-size: cover;
  background-position: center center;
  opacity: ${(p) => (p.$active ? 1 : 0)};
  transform: scale(${(p) => (p.$active ? 1.04 : 1)});
  transition: opacity 1.1s ease, transform 7s ease;
  will-change: opacity, transform;
`;

const HeroVeil = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(28, 22, 20, 0.25) 0%, rgba(28, 22, 20, 0.55) 45%, rgba(28, 22, 20, 0.88) 100%),
    radial-gradient(ellipse at 20% 10%, rgba(196, 120, 132, 0.25), transparent 50%);
  z-index: 1;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  width: min(1160px, 100%);
  margin: 0 auto;
  padding: 7rem 1.25rem 4.5rem;
`;

const HeroEyebrow = styled(motion.p)`
  margin: 0 0 0.85rem;
  font-size: 0.78rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
  font-family: var(--font-body);
`;

const HeroTitle = styled(motion.h1)`
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(3rem, 10vw, 5.6rem);
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.03em;
  color: #fff;
  text-shadow: none;
`;

const HeroLead = styled(motion.p)`
  margin: 1.15rem 0 0;
  max-width: 28rem;
  font-size: clamp(1.05rem, 2vw, 1.2rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.86);
  font-weight: 300;
`;

const HeroActions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.75rem;
`;

const HeroBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.9rem 1.35rem;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  border-radius: 4px;
  transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;

  &.primary {
    background: #fff;
    color: var(--ink);
  }
  &.primary:hover {
    transform: translateY(-2px);
    background: #f7ebe7;
  }
  &.ghost {
    border: 1px solid rgba(255, 255, 255, 0.45);
    color: #fff;
  }
  &.ghost:hover {
    border-color: #fff;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const ServicesSection = styled.section`
  padding: 5rem 0 4rem;
`;

const ServiceRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceItem = styled(motion.div)`
  padding: 0.25rem 0 1rem;
  border-top: 1px solid var(--line);

  h3 {
    margin: 1rem 0 0.45rem;
    font-size: 1.35rem;
  }
  p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

const GallerySection = styled.section`
  padding: 1rem 0 5rem;
`;

const GalleryMasonry = styled.div`
  columns: 3 240px;
  column-gap: 0.85rem;
  margin-top: 2.5rem;
`;

const GalleryItem = styled(motion.button)`
  display: block;
  width: 100%;
  border: 0;
  padding: 0;
  margin: 0 0 0.85rem;
  break-inside: avoid;
  background: transparent;
  cursor: pointer;
  border-radius: 10px;
  overflow: hidden;
  position: relative;

  img {
    width: 100%;
    height: auto;
    display: block;
    vertical-align: middle;
    transition: transform 0.55s ease;
  }

  &:hover img {
    transform: scale(1.04);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(transparent 55%, rgba(28, 22, 20, 0.45));
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  &:hover::after {
    opacity: 1;
  }
`;

const SocialSection = styled.section`
  padding: 4rem 0 5rem;
  background: linear-gradient(145deg, #6a2a37, #1c1614);
  color: #fff;

  h2,
  p {
    color: #fff;
  }
  p {
    opacity: 0.8;
  }
`;

const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;

  @media (max-width: 800px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const SocialCard = styled(motion.a)`
  display: block;
  padding: 1.25rem 1rem;
  text-decoration: none;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  transition: background 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.35);
  }

  h3 {
    color: #fff;
    margin: 0.65rem 0 0.25rem;
    font-size: 1.15rem;
  }
  p {
    margin: 0;
    font-size: 0.9rem;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(16, 12, 10, 0.82);
  display: grid;
  place-items: center;
  z-index: 2000;
  padding: 1.25rem;
`;

const ModalImage = styled.img`
  max-width: min(920px, 94vw);
  max-height: 86vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  width: 2.6rem;
  height: 2.6rem;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
`;

const HERO_IMAGES = [
  "/assets/images/decorations/1df20f15-dce7-40f7-ad47-bff27b231201.JPG",
  "/assets/images/decorations/0eb48322-1092-46eb-b469-dd3c3ac9f86c.JPG",
  "/assets/images/decorations/014910c4-9368-42db-8cc6-69d9ecb52e5a.JPG",
  "/assets/images/decorations/7942cd62-d95e-464b-b031-1c7cf50c4548.JPG",
];

const GALLERY_IMAGES = [
  { src: "/assets/images/decorations/1df20f15-dce7-40f7-ad47-bff27b231201.JPG", alt: "Arche florale" },
  { src: "/assets/images/decorations/7d97c41e-8211-40cb-8524-b49df48a8bb3.JPG", alt: "Décor vertical" },
  { src: "/assets/images/decorations/0eb48322-1092-46eb-b469-dd3c3ac9f86c.JPG", alt: "Table dressée" },
  { src: "/assets/images/decorations/9bfb202c-5567-44b8-b231-8c153da91f20.JPG", alt: "Composition florale" },
  { src: "/assets/images/decorations/014910c4-9368-42db-8cc6-69d9ecb52e5a.JPG", alt: "Espace cérémonie" },
  { src: "/assets/images/decorations/649408e9-5bdd-4a2f-aa59-cc4924538dfc.JPG", alt: "Détail décor" },
  { src: "/assets/images/decorations/96e16394-983f-4451-bf04-27f050dad0c5.JPG", alt: "Salle décorée" },
  { src: "/assets/images/decorations/a647009c-0538-459d-8e82-51584a9fb9ca.JPG", alt: "Ambiance soirée" },
  { src: "/assets/images/decorations/daecc5f6-8b5a-491a-a583-225bf8d96e9d 2.JPG", alt: "Centre de table" },
];

const Home = () => {
  const [slide, setSlide] = useState(0);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const services = [
    {
      title: "Mariages",
      description: "Arches, tables et ambiances sur mesure pour le jour J.",
    },
    {
      title: "Entreprises",
      description: "Décors soignés pour lancements, galas et soirées corporate.",
    },
    {
      title: "Célébrations",
      description: "Anniversaires et fêtes privées avec une vraie présence visuelle.",
    },
    {
      title: "Cérémonies",
      description: "Compositions élégantes et respectueuses pour vos moments sacrés.",
    },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, title: "Facebook", description: "Dernières créations", url: "https://facebook.com/nadiaeventsdecor" },
    { icon: <FaInstagram />, title: "Instagram", description: "Portfolio & coulisses", url: "https://instagram.com/nadiaeventsdecor" },
    { icon: <FaYoutube />, title: "YouTube", description: "Vidéos de réalisations", url: "https://youtube.com/nadiaeventsdecor" },
    { icon: <FaTiktok />, title: "TikTok", description: "Inspirations courtes", url: "https://tiktok.com/@nadiaeventsdecor" },
  ];

  return (
    <HomeContainer>
      <HeroSection>
        {HERO_IMAGES.map((src, i) => (
          <HeroSlide key={src} $src={src} $active={i === slide} />
        ))}
        <HeroVeil />
        <HeroContent>
          <HeroEyebrow
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Location & décoration événementielle
          </HeroEyebrow>
          <HeroTitle
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
          >
            Nadia Event&apos;s Decor
          </HeroTitle>
          <HeroLead
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            Des décors qui marquent — mariages, fêtes et cérémonies, pensés avec goût.
          </HeroLead>
          <HeroActions
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
          >
            <HeroBtn to="/products" className="primary">
              Voir le catalogue
            </HeroBtn>
            <HeroBtn to="/contact" className="ghost">
              Demander un devis
            </HeroBtn>
          </HeroActions>
        </HeroContent>
      </HeroSection>

      <ServicesSection>
        <div className="container">
          <div className="section-title">
            <h2>Nos univers</h2>
            <p>Une direction claire pour chaque type d&apos;événement</p>
          </div>
          <ServiceRow>
            {services.map((service, index) => (
              <ServiceItem
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </ServiceItem>
            ))}
          </ServiceRow>
        </div>
      </ServicesSection>

      <GallerySection>
        <div className="container">
          <div className="section-title">
            <h2>Réalisations</h2>
            <p>Photos réelles — cadrage adapté portrait et paysage</p>
          </div>
          <GalleryMasonry>
            {GALLERY_IMAGES.map((image, index) => (
              <GalleryItem
                key={image.src}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
                viewport={{ once: true }}
                onClick={() => setModalImage(image.src)}
                aria-label={`Agrandir ${image.alt}`}
              >
                <img src={image.src} alt={image.alt} loading="lazy" />
              </GalleryItem>
            ))}
          </GalleryMasonry>
        </div>
        {modalImage && (
          <ModalOverlay onClick={() => setModalImage(null)}>
            <CloseButton type="button" onClick={() => setModalImage(null)} aria-label="Fermer">
              ×
            </CloseButton>
            <ModalImage src={modalImage} alt="Agrandissement" onClick={(e) => e.stopPropagation()} />
          </ModalOverlay>
        )}
      </GallerySection>

      <SocialSection>
        <div className="container" style={{ textAlign: "center" }}>
          <h2>Nous suivre</h2>
          <p>Inspirations et coulisses au fil des projets</p>
          <SocialGrid>
            {socialLinks.map((social, index) => (
              <SocialCard
                key={social.title}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div style={{ fontSize: "1.6rem" }}>{social.icon}</div>
                <h3>{social.title}</h3>
                <p>{social.description}</p>
              </SocialCard>
            ))}
          </SocialGrid>
        </div>
      </SocialSection>
    </HomeContainer>
  );
};

export default Home;
