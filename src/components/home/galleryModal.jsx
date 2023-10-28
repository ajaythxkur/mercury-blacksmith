import React, { useState, useEffect } from "react";
export default function GalleryModal({ nft_data }) {
    const { attributes, name, image } = nft_data;
    console.log(attributes);
    return (
        <React.Fragment>
            <div className="modal fade gallery-modal" id="galleryModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0">
                            <button type="button" className="btn rounded-pill" data-bs-dismiss="modal" aria-label="Close" id="gallery-close">
                                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 96 960 960" width="16" fill="var(--white)"><path d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" /></svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            {nft_data ?
                                <div className="container-fluid">
                                    <div className="row">
                                        <div className="col-md-5">
                                            <div className="gallery-modal-content">
                                                <div className="gallery-image mb-3">
                                                    <img src={image} alt="nft" className="img-fluid" />
                                                </div>
                                                <h5 className="text-center mb-2">{name}</h5>
                                            </div>
                                        </div>
                                        <div className="col-md-7">
                                            <div className="gallery-modal-content">

                                                <div className="container-fluid">
                                                    <div className="row">
                                                        {attributes?.length != 0 ?
                                                            attributes?.map((data, index) => {
                                                                return (
                                                                    <div className="col-md-6" key={index}>
                                                                        <div className="text-center trait-box mb-3">
                                                                            <h6 className=" mb-1">{data.trait_type}</h6>
                                                                            <p className="mb-0">
                                                                                {data.value}
                                                                            </p>

                                                                        </div>
                                                                    </div>
                                                                )
                                                            })
                                                            : ''
                                                        }
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                :
                                <p className="text-center" style={{ color: 'var(--white)' }}>No data found for this NFT.</p>
                            }
                        </div>
                    </div>
                </div>
            </div>

        </React.Fragment >
    )
}