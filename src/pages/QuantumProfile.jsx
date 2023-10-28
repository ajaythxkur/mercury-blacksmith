import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { setuserInfo, clearOAuth, setOAuth2, setAptosAccount } from "../store/slice/authSlice";
import WalletModal from "../components/quantum/WalletModal.jsx";
import ApiClass from "../api/api.js";
export default function QuantumProfile() {
    const dispatch = useDispatch()
    const [myapp, setMyApp] = useState([])
    const navigate = useNavigate()
    const { oauth2, userInfo, aptosAccount, solanaAccount } = useSelector((state) => state.auth);
    useEffect(() => {
        if (oauth2 == undefined) {
            navigate('/quantum')
        }
    }, [oauth2]);

    async function getApplication() {
        let response = await ApiClass.getRequest(`v1/quantum/application/get?discord_id=${userInfo?.id}`, false, {
            'Access_Token': `${oauth2.token_type} ${oauth2.access_token}`
        });
        if (response.data.code == "5001") {
            return
        }
        if (response.data.code == "0000") {
            setMyApp(response?.data?.data)
        }
    }
    useEffect(() => {
        if (userInfo != undefined) {
            // getApplication()
        }
    }, [userInfo])
    function handleAppStatus(v) {
        let result = {
            "pending": "Under Review",
            "approved": "Applicaton Approved",
            "rejected": "Application Rejected",
            "destoryed": "Not Available"
        }
        return result[v]
    }
    async function disconnectWallet(){
        if ("martian" in window) {
            let check = await window.martian.isConnected();
            check == true ? await window.martian.disconnect() : "";
        }
        if ("aptos" in window) {
            let check = await window.aptos.isConnected();
            check == true ? await window.aptos.disconnect() : "";
        }
        if ("rise" in window) {
            let check = await window.rise.isConnected();
            check == true ? await window.rise.disconnect() : "";
        }
    }
    return (
        <React.Fragment>

            <section className="quantum-profile-inner-section">
                <div className="container">
                    <div className="profile-heading d-flex justify-content-between">
                        <h1 className="mb-0">Profile</h1>

                        <div className="wallet-connect">
                            {aptosAccount == undefined || solanaAccount == undefined &&
                                <button className="btn me-2" data-bs-toggle="modal" data-bs-target="#walletModal">Connect Wallet</button>
                            }
                            <Link to="/quantum">
                                <button className="btn">Go Back</button>
                            </Link>
                        </div>

                    </div>
                    <hr style={{ color: 'var(--white)' }} />
                    <div className="row">
                        {aptosAccount != undefined &&
                            <div className="col-md-6">
                                <div className="profile-wrapper mb-3">
                                    <div className="d-flex profile-box gap-3">
                                        <div>

                                            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="var(--black)"><path d="M16 12h2v4h-2z"></path><path d="M20 7V5c0-1.103-.897-2-2-2H5C3.346 3 2 4.346 2 6v12c0 2.201 1.794 3 3 3h15c1.103 0 2-.897 2-2V9c0-1.103-.897-2-2-2zM5 5h13v2H5a1.001 1.001 0 0 1 0-2zm15 14H5.012C4.55 18.988 4 18.805 4 18V8.815c.314.113.647.185 1 .185h15v10z"></path></svg>
                                        </div>
                                        <div className="profile-box-content">
                                            <h5 className="text-capitalize mb-1">aptos wallet info</h5>
                                            <p className="mb-0" style={{ wordBreak: "break-all" }}>Address: {aptosAccount.address}</p>
                                            <button className="btn p-0 border-0" onClick={() =>{ dispatch(setAptosAccount(undefined)), disconnectWallet()}}>
                                                Disconnect Wallet
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        }
                        <div className="col-md-6">
                            <div className="profile-wrapper mb-3">
                                <div className="d-flex profile-box gap-3">
                                    <div>

                                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="var(--black)"><path d="M16 12h2v4h-2z"></path><path d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"></path></svg>
                                    </div>
                                    {userInfo != undefined &&

                                        <div className="profile-box-content">
                                            <h5 className="text-capitalize mb-1">discord info</h5>
                                            <p className="mb-0">Name: {userInfo.username}#{userInfo.discriminator}</p>
                                            <button className="btn p-0 border-0" onClick={() =>dispatch(clearOAuth(undefined))}>
                                                Logout
                                            </button>
                                        </div>
                                    }
                                </div>

                            </div>
                        </div>
                        {/* <div className="col-md-6">
                            <div className="profile-wrapper mb-3">
                                <div className="d-flex profile-box gap-3">
                                    <div>

                                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="var(--black)"><path d="M16 12h2v4h-2z"></path><path d="M5 21h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2zm3-7 2.363 2.363L14 11l5 7H5l3-4z"></path></svg>
                                    </div>
                                    <div className="profile-box-content">
                                        <h5 className="text-capitalize mb-1">Immutable Legends Holder</h5>
                                        <p className="mb-0">Total NFTs Hold: 12</p>
                                    </div>
                                </div>

                            </div>
                        </div> */}
                        {/* <div className="col-md-6">
                            <div className="profile-wrapper mb-3">
                                <div className="d-flex profile-box gap-3">
                                    <div>

                                        <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="var(--black)"><path d="M16 12h2v4h-2z"></path><path d="M20 12v6a1 1 0 0 1-2 0V4a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v14c0 1.654 1.346 3 3 3h14c1.654 0 3-1.346 3-3v-6h-2zm-6-1v2H6v-2h8zM6 9V7h8v2H6zm8 6v2h-3v-2h3z"></path></svg>
                                    </div>
                                    <div className="profile-box-content">
                                        <h5 className="text-capitalize mb-1">Membership</h5>
                                        <p className="mb-0">Membership Type: Normal</p>
                                    </div>
                                </div>

                            </div>
                        </div> */}
                        <hr style={{ color: "var(--white)" }} />
                        {/* {myapp?.length != 0 &&
                            <div className="col-md-12">
                                <div className="application-all">
                                    <h4 className="mb-2">Your applications</h4>
                                    <div className="container p-0">
                                        <div className="row">
                                            {myapp?.map((v, i) => {
                                                return (
                                                    <div className="col-md-4" key={i}>
                                                        <div className="project-box  mb-3">
                                                            <p>Project Name - {v.project_name}</p>
                                                            <p>Chain - {v.chain}</p>
                                                            <p>Claimable Spots - {v.spots_offered}</p>
                                                            <p>Claim Role - {v.spots_type}</p>
                                                            <span className="badge" style={{ backgroundColor: "var(--main)" }}>{handleAppStatus(v.status)}</span>
                                                        </div>
                                                    </div>
                                                )
                                            })}

                                        </div>
                                    </div>

                                </div>
                            </div>
                        } */}

                    </div>
                </div>
            </section>
            <WalletModal />
        </React.Fragment>
    )
}