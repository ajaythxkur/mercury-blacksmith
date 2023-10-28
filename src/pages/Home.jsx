import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay, Pagination } from "swiper";
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import GalleryModal from "../components/home/galleryModal.jsx";
import ApiClass from "../api/api.js";
import { Link } from "react-router-dom";
export default function Home({ home_data }) {
    const [nftData, setNFTData] = useState({});

    const [team_data, setTeamData] = useState([])
    const market_info = [
        {
            name: "Topaz",
            image: "https://www.topaz.so/images/topaz-dark-logo.svg",
            link: "https://www.topaz.so/collection/Immutable-Legends-8869f49c4a"
        },
        {
            name: "Bluemove",
            image: "https://bluemove.net/static/media/logo.06393e2ad1bdedc0f54d932d8c86c8aa.svg",
            link: "https://bluemove.net/collection/immutable-legends"
        }
    ]
    async function getTeam() {
        let response = await ApiClass.getRequest('v1/home/team_get', false);
        if (response?.data?.code == "5001") {
            return
        }
        if (response?.data?.code == "0000") {
            setTeamData(response?.data?.data)
            return
        }
    }

    useEffect(() => {
        getTeam()
    }, [])

    return (
        <>
            {/* Banner  */}
            <section className="home-section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 order-2 order-md-1">
                            <div className="immutable-banner-left text-center text-md-start">
                                <h1 className="text-capitalize">immutable legends</h1>
                                <p className="mb-0">A Society of 1212 legends on Aptos</p>
                                <hr style={{ color: 'var(--white)' }} />
                                <Link to="/quantum">
                                    <button className="btn text-capitalize" style={{ fontWeight: "500" }}>Whitelist Tool <sup>Beta</sup></button>

                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 order-1 order-md-2">
                            <div className="immutable-banner-right">
                                <div className="d-flex justify-content-center justify-content-md-start">
                                    <div className="immutable-box rounded" style={{ backgroundImage: "url(/images/home.webp)" }}>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Collection Section */}
            <section className="collection-section" id="explore-sec">

                <div className="container">
                    <div className="heading text-center">
                        <h2 className="text-capitalize">Explore Collection</h2>
                        <hr style={{ color: 'var(--white)' }} />
                    </div>
                    <div className="row justify-content-center">
                        {market_info.map((v, i) => {
                            return (
                                <div className="col-md-6 col-xl-4" key={i}>
                                    <div className="market-info rounded d-flex gap-4">
                                        <div className="market-image">
                                            <img src={v.image} alt="collection-market" className="img-fluid" />
                                        </div>
                                        <div className="market-content">
                                            <h5 className="mb-1">{v.name}</h5>
                                            <a href={v.link} className="mb-0" target="blank" style={{ cursor: "pointer" }}>Explore Now</a>
                                        </div>

                                    </div>
                                </div>
                            )
                        })}

                    </div>
                </div>
            </section>

            {/* Roadmap  */}
            {/* <section className="roadmap-section">

                <div className="container">
                    <div className="heading text-center">
                        <h2 className="text-capitalize">Roadmap</h2>
                        <hr style={{ color: 'var(--white)' }} />
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="roadmap-info text-center">
                                <p className="mb-0">The roadmap for our NFT project aims to avoid the mistakes made by other projects with no vision or fake promises. To achieve this, we are offering a free mint to struggling Legends on Aptos and developing our own tools to grow the ecosystem. After the mint team will be focused on <span>holder verification, DAO formation, and staking</span>.
                                    This month, we have tested our <span>wallet submission tool</span> and will soon make it available to other communities after improving its user interface. We are also working on an on-chain and off-chain <span>WL Raffle system</span> that will be available for all projects and provide special rewards for our holders.
                                    In addition, our team is working on <span>revenue generation</span> sources that will be revealed in due time.
                                </p>
                            </div>

                        </div>

                    </div>
                </div>

            </section> */}
            {/* Gallery  */}

            {home_data?.length != 0 &&
                <section className="gallery-section">
                    <div className="container">
                        <div className="heading text-center">
                            <h2 className="text-capitalize">nft gallery</h2>
                            <hr style={{ color: 'var(--white)' }} />
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-md-12">
                                <Swiper
                                    spaceBetween={30}
                                    slidesPerView={4}
                                    onSlideChange={() => { }}
                                    onSwiper={(swiper) => { }}
                                    className="gallery-swiper"
                                    modules={[Autoplay, Pagination]}
                                    autoplay={{
                                        delay: 7000,
                                        disableOnInteraction: true,
                                    }}
                                    loop={true}
                                    breakpoints={{
                                        320: {
                                            slidesPerView: 2,
                                        },
                                        767: {
                                            slidesPerView: 3,
                                        },
                                        1199: {
                                            slidesPerView: 4,
                                        },
                                    }}
                                >
                                    {home_data.map((v, i) => {
                                        return (
                                            <SwiperSlide key={i}>
                                                <div className="gallery-content" onClick={() => setNFTData(v)} data-bs-toggle="modal" data-bs-target="#galleryModal">
                                                    <img src={v.image} alt="gallery" className="img-fluid rounded" />
                                                </div>
                                            </SwiperSlide>
                                        )
                                    })}

                                </Swiper>
                                <hr style={{ color: "var(--white)" }} />
                                <p className="text-center mb-0" style={{ color: "var(--white)" }}>Click on the NFT to view its properties.</p>
                            </div>
                        </div>
                    </div>
                </section>
            }

            {/* Team  */}
            {team_data?.length != 0 &&
                <section className="team-section">

                    <div className="container">
                        <div className="heading text-center">
                            <h2 className="text-capitalize">meet our team</h2>
                            <hr style={{ color: 'var(--white)' }} />
                        </div>
                        <div className="row justify-content-center">
                            {team_data.map((v, i) => {
                                return (
                                    <div className="col-md-6 col-xl-5" key={i}>
                                        <div className="team-info rounded d-flex gap-4">
                                            <div className="team-image">
                                                {/* <img src={v.profile_image} alt="team-image" className="img-fluid" /> */}
                                                <img SRC={v.profile_image} alt="team-image" className="img-fluid" />
                                            </div>
                                            <div className="team-content">
                                                <h5 className="mb-1">{v.name}</h5>
                                                <p className="mb-2">{v.position}</p>
                                                <a href={`https://www.twitter.com/${v.twitter_link}`} target="blank">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" style={{ fill: 'var(--black)' }}><path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.645 8.645 0 0 1-2.019 2.083z" /></svg>
                                                </a>
                                            </div>

                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                    </div>

                </section>
            }


            {/* Products  */}
            {/* <section className="product-section">

                <div className="container">
                    <div className="heading text-center">
                        <h2 className="text-capitalize">check our products</h2>
                        <hr style={{ color: 'var(--white)' }} />
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-md-4">
                            <div className="product-info d-flex gap-3 align-items-center">
                                <div className="product-logo">
                                    <img src="/images/strong.webp" alt="product" className="img-fluid" />
                                </div>
                                <h4 className="mb-0">Rafflor</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}


            <GalleryModal nft_data={nftData} />
        </>
    )
}
