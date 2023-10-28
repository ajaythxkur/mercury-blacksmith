import React, { useState, useEffect } from "react";
import ApiClass from "../api/api.js";
import _ from "lodash";
import Toast from "../common/Toast.js";
export default function AddOurBot() {
    const [Load, setLoad] = useState(false)
    const static_link = "https://discord.com/oauth2/authorize?client_id=1073996589309378661&scope=bot&permissions=8"

    async function getBotInfo() {
        window.location.replace(
            static_link
        )
        return
        setLoad(true)
        let response = await ApiClass.getRequest('v1/quantum/user/get_info', false);
        if (response.data.code == "5001") {
            return
        }
        if (response.data.code == "0000") {
            let { client_id, redirect_uri, scopes } = response?.data?.data;
            window.location.replace(
                `https://discord.com/oauth2/authorize?client_id=1073996589309378661&redirect_uri=http://192.168.29.48:5173/quantum&scope=bot&permissions=8`
            );
        }
    }



    return (
        <>
            <section className="not-login-sec">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-12">
                            <div className="discord-login text-center">
                                {Load ?
                                    <button className="btn" disabled>
                                        Adding our bot! Please Wait
                                    </button>
                                    :
                                    <>
                                        <button className="btn" onClick={() => getBotInfo()}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="var(--white)"><path d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"></path></svg>
                                            &nbsp;Add Bot
                                        </button>
                                        <p className="text-center mt-3 fw-bold" style={{ color: 'var(--white)' }}>Add our bot to your server.</p>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}