import React, { useState, useEffect } from "react";
export default function ClaimModal({ roles_of_user, guild_we_have, submitAddress, submitLoading, submitted }) {
    const [isYes, setYes] = useState(false)
    const [loading, setLoading] = useState(true)
    const onlyInLeft = (left, right, compareFunction) =>
        left.filter(leftValue =>
            right.some(rightValue =>
                compareFunction(leftValue, rightValue)))

    function isRoleExist(a, b) {
        return parseFloat(a.id) === parseFloat(b);
    }

    async function checkEligiblity() {
        let isExist = await onlyInLeft(guild_we_have?.roles, roles_of_user, isRoleExist);
        isExist?.length != 0 ? setYes(true) : '';
        console.log(isExist);
        setLoading(false)
    }
    useEffect(() => {
        if (roles_of_user?.length != 0 && Object.keys(guild_we_have)?.length != 0) {
            checkEligiblity()
        }
        if (roles_of_user?.length == 0) {
            setLoading(false)
            setYes(false)
        }
    }, [roles_of_user, guild_we_have])
    return (
        <React.Fragment>
            <div className="modal fade quantum-claim-modal" data-bs-backdrop="static" data-bs-keyboard="false" id="quantumclaimModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0">
                            <button type="button" className="btn rounded-pill" data-bs-dismiss="modal" aria-label="Close" id="quantum-claim-close">
                                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 96 960 960" width="16" fill="var(--white)"><path d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" /></svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="quantum-claim-content px-3">
                                <h5 className="mb-2 text-center">{guild_we_have?.name}</h5>
                                <p className="mb-2 text-center">
                                    {guild_we_have?.quantum_application?.description}
                                </p>
                                <p className="mb-0 text-center">
                                    <span className="badge" style={{ backgroundColor: "var(--main)" }}>
                                        {guild_we_have?.quantum_application?.chain}
                                    </span>
                                </p>
                                <hr style={{ color: "var(--white)" }} />
                                <p className="mb-2 text-center">Roles Required</p>
                                <p className="mb-0 d-flex gap-2 justify-content-center">
                                    {guild_we_have?.roles != undefined && guild_we_have?.roles?.length != 0 ?
                                        guild_we_have?.roles?.map((v, i) => {
                                            return (
                                                <span className="badge"  style={{ backgroundColor: "var(--main)" }} key={i}>
                                                    {v.name}
                                                </span>
                                            )
                                        })
                                        :
                                        <span>No Roles Added Yet</span>
                                    }
                                </p>
                                <hr style={{ color: "var(--white)" }} />
                                {loading ?
                                    <div className="claim-button">
                                        <button className="w-100 btn d-flex gap-3 align-items-center justify-content-center">
                                            <span>Checking Your Roles, Please Wait!</span>
                                        </button>
                                    </div> :
                                    <>
                                        {submitted == true ?
                                            <>
                                                {isYes == true ?
                                                    <div className="claim-button">
                                                        <button className="w-100 btn" onClick={() => submitAddress(guild_we_have.id)}>
                                                            Claim Whitelist
                                                        </button>
                                                    </div>
                                                    :
                                                    <>
                                                        <div className="claim-button">
                                                            <button className="w-100 btn" disabled>
                                                                Claim Whitelist
                                                            </button>
                                                        </div>
                                                        <p className="text-center mt-2">You don't meet the eligibility criteria.</p>
                                                    </>
                                                }
                                            </>
                                            :
                                            <div className="claim-button">
                                                <button className="w-100 btn" disabled>
                                                    Whitelist Claimed
                                                </button>
                                            </div>
                                        }
                                    </>

                                }


                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </React.Fragment >
    )
}