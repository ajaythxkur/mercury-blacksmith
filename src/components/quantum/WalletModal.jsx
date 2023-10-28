import React, { useState, useEffect } from "react";
import Toast from '../../common/Toast.js';
import { useDispatch, useSelector } from "react-redux";
import { setAptosAccount } from "../../store/slice/authSlice.js";
export default function WalletModal() {
    const dispatch = useDispatch();
    const { aptosAccount } = useSelector((state) => state.auth);

    const [chain, setChain] = useState('')
    const [connected_wallet, setConnectedWallet] = useState([])
    const all_wallets = {
        "aptos": [
            {
                name: "Martian Wallet",
                key: "martian"
            },
            {
                name: "Petra Wallet",
                key: "aptos"
            },
            {
                name: "Rise Wallet",
                key: "rise"
            }
        ],
        "solana":[
            {
                name:"Phantom Wallet",
                key:"phantom"
            }
        ]
    }
    async function connectWallet(key) {

        if (key == "martian") {
            if ("martian" in window) {
                try {
                    await window.martian.connect();
                } catch (error) {
                    console.log(error)
                    Toast.error(error)
                    return
                }
                try {
                    let acc = await window.martian.account();
                    dispatch(setAptosAccount(acc))
                    document.getElementById('wallet-modal-close').click()
                    Toast.success("Martian Wallet Connected")
                } catch (error) {
                    Toast.error(error)
                }
                return
            }
            Toast.error("Install Martian Wallet First")
            return
        }
        //aptos
        if (key == "aptos") {
            if ("aptos" in window) {
                try {
                    await window.aptos.connect();
                } catch (error) {
                    Toast.error(error?.name)
                    return
                }
                try {
                    let acc = await window.aptos.account();
                    dispatch(setAptosAccount(acc))
                    document.getElementById('wallet-modal-close').click()
                    Toast.success("Petra Wallet Connected")
                } catch (error) {
                    Toast.error(error?.name)
                }
                return
            }
            Toast.error("Install Petra Wallet First")
            return
        }
        //rise
        if (key == "rise") {
            if ("rise" in window) {
                try {
                    await window.rise.connect();
                } catch (error) {
                    Toast.error(error)
                    return
                }
                try {
                    let acc = await window.rise.account();
                    dispatch(setAptosAccount(acc))
                    document.getElementById('wallet-modal-close').click()
                    Toast.success("Rise Wallet Connected")
                } catch (error) {
                    Toast.error(error)
                }
                return
            }
            Toast.error("Install Rise Wallet First")
            return
        }
        //phantom
        if (key == "phantom") {
            if ("phantom" in window) {

                const provider = window.phantom?.solana;
                try {
                    await provider.connect();
                } catch (error) {
                    Toast.error(error?.message)
                    return
                }
                // try {
                //     let acc = await provider.account();
                //     // dispatch(setAptosAccount(acc))
                //     document.getElementById('wallet-modal-close').click()
                //     Toast.success("Phantom Wallet Connected")
                // } catch (error) {
                //     console.log(error)
                //     Toast.error(error)
                // }
                return
            }
            Toast.error("Install Phantom wallet First")
            return
        }
    }
    useEffect(() => {
        if (aptosAccount != undefined) {
            setConnectedWallet(...connected_wallet, ["aptos"])
        } else {
            setConnectedWallet("")
        }
    }, [aptosAccount])





    return (
        <React.Fragment>
            <div className="modal fade wallet-modal" data-bs-backdrop="static" data-bs-keyboard="false" id="walletModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-sm">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0">
                            <button type="button" className="btn rounded-pill" data-bs-dismiss="modal" aria-label="Close" id="wallet-modal-close" onClick={() => setChain('')}>
                                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 96 960 960" width="16" fill="var(--white)"><path d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" /></svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="chain-selection">
                                {chain == "" ?
                                    <>
                                        {Object.keys(all_wallets).map((v, i) => {
                                            return (
                                                <React.Fragment key={i}>
                                                    {!connected_wallet.includes(v) &&
                                                        <button className="btn w-100 mb-2 p-2 rounded border" onClick={() => setChain(v)}>
                                                            {v}
                                                        </button>
                                                    }
                                                </React.Fragment>
                                            )
                                        })}
                                    </>
                                    :
                                    <>
                                        {all_wallets[chain].map((v, i) => {
                                            return (
                                                <button type="button" className="btn w-100 mb-2 p-2 rounded border" key={i} onClick={() => connectWallet(v.key)} >
                                                    {v.name}
                                                </button>
                                            )
                                        })}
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