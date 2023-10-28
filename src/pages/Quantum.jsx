import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import ApiClass from "../api/api";
import { setOAuth2, setuserInfo } from "../store/slice/authSlice.js";
import { Link } from "react-router-dom";
import ClaimModal from "../components/quantum/ClaimModal.jsx";
import ApplicationModal from "../components/quantum/ApplicationModal";
import axios from "axios";
import _ from "lodash";
import Toast from "../common/Toast.js";
export default function Quantum() {
    const discord_base_url = "https://discord.com/api";
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { oauth2, userInfo, aptosAccount } = useSelector((state) => state.auth);
    const campaign_type = [{ key: "my", value: "My" }, { key: "running", value: "Live" }, { key: "upcoming", value: "Upcoming" }, { key: "expired", value: "Past" }];
    const [clickedTab, setClickedTab] = useState('my');
    const [guildArr, setGuildArr] = useState([])
    const [AllList, setAllList] = useState({})
    const [Load, setLoad] = useState(false)
    const [userRoles, setUserRoles] = useState([])
    const [eligibleGuild, setElibigbleGuild] = useState({})
    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitted, setSubmitted] = useState(null)
    async function getInfo() {
        setLoad(true)
        let response = await ApiClass.getRequest('v1/quantum/user/get_info', false);
        if (response.data.code == "5001") {
            return
        }
        if (response.data.code == "0000") {
            let { client_id, redirect_uri, scopes } = response?.data?.data;
            window.location.replace(
                `https://discord.com/api/oauth2/authorize?client_id=${client_id}&redirect_uri=${redirect_uri}&response_type=code&scope=${scopes}`
            );
        }
    }

    //token generate
    async function getUserToken(code) {
        setLoad(true)
        let response = await ApiClass.postRequest(`v1/quantum/user/generate_token?code=${code}`, false);
        if (response.data.code == "5001") {
            setLoad(false)
            return
        }
        if (response.data.code == "0000") {
            dispatch(setOAuth2(response.data?.data));
            setLoad(false)

        }
    }
    async function searchCode() {
        let params = new URLSearchParams(window.location.search);
        params.has("code") ? await getUserToken(params.get("code")) : "";
    }
    async function getUserInfo() {
        try {
            let user = await axios.get(`${discord_base_url}/users/@me`, {
                headers: {
                    'Authorization': `${oauth2.token_type} ${oauth2.access_token}`
                }
            });
            let pick_user = _.pick(user.data, ["id", "username", "discriminator", "avatar", "locale"])
            dispatch(setuserInfo(pick_user));
        } catch (error) {
            console.log(error)
        }
    }
    //user guilds
    async function getUserGuild() {
        await new Promise((resolve) => {
            setTimeout(resolve(), 2000)
        })
        try {
            let all_guild = await axios.get(`${discord_base_url}/users/@me/guilds`, {
                headers: {
                    'Authorization': `${oauth2.token_type} ${oauth2.access_token}`
                }
            });
            setGuildArr(all_guild.data);
        } catch (error) {
            console.log(error)
        }
    }
    //get fuckers
    async function getList() {
        let response = await ApiClass.getRequest(`v1/quantum/bot/get_list`, false, { 'Access_Token': `${oauth2.token_type} ${oauth2.access_token}` });
        if (response.data.code == "5001") {
            return
        }
        if (response.data.code == "0000") {
            setAllList(response.data.data || {})
        }
    }
    //code
    useEffect(() => {
        if (!oauth2) {
            searchCode()
        }
    }, [])
    useEffect(() => {
        if (oauth2 != undefined && userInfo == undefined) {
            getUserInfo()
        }
        if (oauth2 != undefined) {
            getList()
            getUserGuild()
        }
    }, [oauth2])
    //gandu code
    const onlyInLeft = (left, right, compareFunction) =>
        left.filter(leftValue =>
            right.some(rightValue =>
                compareFunction(leftValue, rightValue)))
    function isIdExist(a, b) {
        return parseFloat(a.guild_id) === parseFloat(b.id);
    }
    async function mySettle() {
        let isExist = await onlyInLeft(AllList["my"], guildArr, isIdExist);
        setAllList(prevState => {
            let x = prevState
            x.my = isExist;
            return x
        }
        )
    }
    //be aware
    useEffect(() => {
        if (Object.keys(AllList).length != 0 && guildArr.length != 0) {
            mySettle()
        }
    }, [AllList, guildArr])

    //get user roles and check his/her eligibility
    async function getUserRoles(guild_id, guild_we_have) {
        setElibigbleGuild(guild_we_have || [])
        try {
            let all_roles = await axios.get(`${discord_base_url}/users/@me/guilds/${guild_id}/member`, {
                headers: {
                    'Authorization': `${oauth2.token_type} ${oauth2.access_token}`
                }
            });
            setUserRoles(all_roles?.data?.roles)
        } catch (error) {
            console.log(error)
        }
    }

    //submit whitelist
    async function submitAddress(id) {
        //check address first
        //if user submits address, add check according to the chain
        if (userInfo == undefined) {
            Toast.error("Please Login with discord again.")
        }
        if (aptosAccount == undefined) {
            document.getElementById("quantum-claim-close").click()
            navigate('/quantum/profile')
            Toast.error("Connect your aptos wallet first.")
        }
        setSubmitLoading(true)

        const body = {
            discord_id: userInfo?.id,
            quantum_guilds_id: id,
            wallet_address: aptosAccount?.address,
            name: userInfo?.username,
            discriminator: userInfo?.discriminator
        }
        let response = await ApiClass.postRequest(`v1/quantum/whitelist/create`, false, body);
        if (response.data.code == "5001") {
            Toast.error(response?.data?.comment)
            setSubmitLoading(false)
            return
        }
        if (response.data.code == "0000") {
            Toast.success(response?.data?.comment)
            setSubmitLoading(false)
            checkWhitelist(id)
        }
    }
    async function checkWhitelist(id) {
        let response = await ApiClass.getRequest(`v1/quantum/whitelist/check?q_id=${id}&discord_id=${userInfo?.id}`, false,);
        console.log(response)
        if (response.data.code == "5001") {
            setSubmitted(response?.data?.success)
            return
        }
        if (response.data.code == "0000") {
            setSubmitted(response?.data?.success)
            return
        }
    }
    return (
        <>
            {oauth2 != undefined ?
                <section className="not-login-sec">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-12">
                                <div className="discord-login text-center">
                                    {Load ?
                                        <button className="btn" disabled>
                                            Logging you in! Please Wait
                                        </button>
                                        :

                                        <button className="btn" onClick={() => getInfo()}>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="var(--white)"><path d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"></path></svg>
                                            &nbsp;Login
                                        </button>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                :
                <section className="logged-in-sec">
                    <div className="container">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="quantum-logged-tabs">
                                    <div className="d-lg-flex justify-content-between align-items-center px-3">

                                        <nav>
                                            <div className="nav nav-tabs gap-3 mb-3 mb-lg-0 " id="nav-tab-quantum" role="tablist">
                                                {Object.keys(AllList).length != 0 &&
                                                    Object.keys(AllList)?.map((v, index) => {
                                                        return (
                                                            <button className={`nav-link rounded text-capitalize ${v == clickedTab ? "active" : ""}`} id={`nav-${v}-tab`} data-bs-toggle="tab" data-bs-target={`#nav-${v}`} type="button" role="tab" aria-controls={`nav-${v}`} aria-selected="true"
                                                                onClick={() => setClickedTab(v)} key={index}>{v} Projects</button>
                                                        )
                                                    })}


                                            </div>
                                        </nav>
                                        <div className="d-flex gap-2">
                                            <div className="connect-button">
                                                <a>
                                                    <button className="btn" style={{ color: "var(--main)" }} data-bs-toggle="modal" data-bs-target="#applicationModal">
                                                        Submit your project
                                                    </button>
                                                </a>
                                            </div>
                                            <div className="connect-button">
                                                <Link to="/quantum/profile">
                                                    <button className="btn">
                                                        Profile
                                                    </button>
                                                </Link>
                                            </div>
                                            <div className="connect-button">
                                                <Link to="/add-bot">
                                                    <button className="btn">
                                                        Add Our Bot
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <hr style={{ color: "var(--white)" }} />
                                    <div className="tab-content tab-quantum border" id="nav-quantum-tab" >
                                        {Object.keys(AllList)?.length != 0 ?
                                            <>


                                                {Object.keys(AllList).map((v, index) => {
                                                    return (
                                                        <div className={`tab-pane fade ${v == clickedTab ? "show active" : ""}`} id={`nav-${v}`} role="tabpanel" aria-labelledby={`nav-${v}-tab`} key={index}>
                                                            <div className="container-fluid">
                                                                <div className="row">

                                                                    {
                                                                        AllList.hasOwnProperty(clickedTab) &&
                                                                            AllList[clickedTab].length == 0 ?
                                                                            <div className="text-center">
                                                                                <p>No Projects found Right Now. Come back later!</p>
                                                                            </div>
                                                                            :

                                                                            AllList[clickedTab].map((v, i) => {
                                                                                return (

                                                                                    <div className="col-md-6 col-xl-4" key={i}>
                                                                                        <div className="quantum-outer " style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.88), rgba(0, 0, 0, 0.9)),url("https://cdn.discordapp.com/icons/${v.guild_id}/${v.icon}.png")` }}>
                                                                                            <div className="quantum-content-box">
                                                                                                <h4 className="text-center mb-2">{v.name}</h4>
                                                                                                <div className="d-flex justify-content-center gap-3">
                                                                                                    <a href={v.quantum_application.website} target="blank">
                                                                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="var(--white)"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm7.931 9h-2.764a14.67 14.67 0 0 0-1.792-6.243A8.013 8.013 0 0 1 19.931 11zM12.53 4.027c1.035 1.364 2.427 3.78 2.627 6.973H9.03c.139-2.596.994-5.028 2.451-6.974.172-.01.344-.026.519-.026.179 0 .354.016.53.027zm-3.842.7C7.704 6.618 7.136 8.762 7.03 11H4.069a8.013 8.013 0 0 1 4.619-6.273zM4.069 13h2.974c.136 2.379.665 4.478 1.556 6.23A8.01 8.01 0 0 1 4.069 13zm7.381 6.973C10.049 18.275 9.222 15.896 9.041 13h6.113c-.208 2.773-1.117 5.196-2.603 6.972-.182.012-.364.028-.551.028-.186 0-.367-.016-.55-.027zm4.011-.772c.955-1.794 1.538-3.901 1.691-6.201h2.778a8.005 8.005 0 0 1-4.469 6.201z"></path></svg>
                                                                                                    </a>
                                                                                                    <a href={v.quantum_application.twitter} target="blank">
                                                                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="var(--white)"><path d="M14.82 4.26a10.14 10.14 0 0 0-.53 1.1 14.66 14.66 0 0 0-4.58 0 10.14 10.14 0 0 0-.53-1.1 16 16 0 0 0-4.13 1.3 17.33 17.33 0 0 0-3 11.59 16.6 16.6 0 0 0 5.07 2.59A12.89 12.89 0 0 0 8.23 18a9.65 9.65 0 0 1-1.71-.83 3.39 3.39 0 0 0 .42-.33 11.66 11.66 0 0 0 10.12 0q.21.18.42.33a10.84 10.84 0 0 1-1.71.84 12.41 12.41 0 0 0 1.08 1.78 16.44 16.44 0 0 0 5.06-2.59 17.22 17.22 0 0 0-3-11.59 16.09 16.09 0 0 0-4.09-1.35zM8.68 14.81a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.93 1.93 0 0 1 1.8 2 1.93 1.93 0 0 1-1.8 2zm6.64 0a1.94 1.94 0 0 1-1.8-2 1.93 1.93 0 0 1 1.8-2 1.92 1.92 0 0 1 1.8 2 1.92 1.92 0 0 1-1.8 2z"></path></svg>
                                                                                                    </a>
                                                                                                    <a href={v.quantum_application.discord} target="blank">
                                                                                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="var(--white)"><path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.249.037.499.062.761.062.361 0 .724-.05 1.061-.137a4.027 4.027 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.026 4.026 0 0 1 4.028-4.028c1.16 0 2.207.486 2.943 1.272a7.957 7.957 0 0 0 2.556-.973 4.02 4.02 0 0 1-1.771 2.22 8.073 8.073 0 0 0 2.319-.624 8.645 8.645 0 0 1-2.019 2.083z"></path></svg>
                                                                                                    </a>
                                                                                                </div>
                                                                                                <hr />
                                                                                                <div className="d-flex justify-content-between">
                                                                                                    <p className="mb-2 left">Available Claims</p>
                                                                                                    <p className="mb-2 right">
                                                                                                        {v.quantum_application.spots_offered}
                                                                                                    </p>
                                                                                                </div>
                                                                                                <div className="d-flex justify-content-between">
                                                                                                    <p className="mb-2 left">Mint Date</p>
                                                                                                    <p className="mb-2 right">
                                                                                                        {v.quantum_application.mint_date == "" ? "TBA" : v.quantum_application.mint_date}
                                                                                                    </p>
                                                                                                </div>
                                                                                                <div className="d-flex justify-content-between">
                                                                                                    <p className="mb-2 left">Chain</p>
                                                                                                    <p className="mb-2 right text-capitalize">
                                                                                                        {v.quantum_application.chain}
                                                                                                    </p>
                                                                                                </div>
                                                                                                <hr />
                                                                                                <div className="obtain-button">
                                                                                                    {v.current_status == "running" && guildArr.some(item => item.id == v.guild_id) ?
                                                                                                        <>

                                                                                                            <button className="btn w-100"
                                                                                                                data-bs-toggle="modal"
                                                                                                                data-bs-target="#quantumclaimModal"
                                                                                                                onClick={() => { getUserRoles(v.guild_id, v), checkWhitelist(v.id) }}
                                                                                                            >
                                                                                                                Check Eligibility
                                                                                                            </button>
                                                                                                        </>
                                                                                                        :
                                                                                                        <button className="btn w-100"
                                                                                                            disabled
                                                                                                        >
                                                                                                            Check Eligibility
                                                                                                        </button>
                                                                                                    }
                                                                                                </div>
                                                                                            </div>

                                                                                        </div>
                                                                                    </div>
                                                                                )
                                                                            })
                                                                    }


                                                                </div>
                                                            </div>
                                                        </div>

                                                    )
                                                })}

                                            </>
                                            :
                                            <div className="text-center d-flex align-items-center justify-content-center" style={{ minHeight: "75vh" }}>
                                                <p className="fw-bold" style={{ color: 'var(--white)' }}>No Projects Found. Come back later.</p>
                                            </div>
                                        }

                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            }
            <ClaimModal roles_of_user={userRoles} guild_we_have={eligibleGuild} submitAddress={submitAddress} submitLoading={submitLoading} submitted={submitted} />
            <ApplicationModal />
        </>
    )
}