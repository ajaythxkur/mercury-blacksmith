import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup';
import Toast from "../../common/Toast.js";
import ApiClass from "../../api/api";
import { useSelector } from "react-redux";
import { values } from "lodash";
export default function ApplicationModal() {
    const [loading, setLoading] = useState(false)
    const { oauth2, userInfo } = useSelector((state) => state.auth)
    const formik = useFormik({
        initialValues: {
            project_name: '',
            description: '',
            website: '',
            twitter: '',
            discord: '',
            supply: '',
            mint_date: '',
            chain: '',
            spots_type: '',
            spots_offered: '',
        },
        validationSchema: Yup.object({
            project_name: Yup.string().required("Add project Name."),
            description: Yup.string().max(25, "Maximum 25 characters allowed."),
            discord: Yup.string().required("Must provide discord link."),
            supply: Yup.number(),
            chain: Yup.string().required("Must select chain."),
            spots_type: Yup.string().required("Must specify spot type."),
            spots_offered: Yup.number().required("Must add amount of claims.")
        }),
        onSubmit: async (values) => {
            setLoading(true)
            if (oauth2 == undefined || userInfo == undefined) {
                Toast.error("Unknown request")
            }
            values.username = userInfo?.username;
            values.discord_id = userInfo?.id;
            values.discriminator = userInfo?.discriminator;
            let response = await ApiClass.postRequest(`v1/quantum/application/fill`, false, values, {
                'Access_Token': `${oauth2.token_type} ${oauth2.access_token}`
            });
            if (response.data.code == "4001") {
                setLoading(false)
                Toast.error(response?.data?.comment)
                return
            }
            if (response.data.code == "5001") {
                setLoading(false)
                Toast.error(response?.data?.comment)
                return
            }
            if (response.data.code == "0000") {
                setLoading(false)
                Toast.success(response?.data?.comment)
                resetForm()
                document.getElementById("application-close").click()
            }
        }
    });
    const { handleSubmit, handleChange, errors, touched, resetForm, values } = formik;
    return (
        <React.Fragment>
            <div className="modal fade quantum-claim-modal" id="applicationModal" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header justify-content-end border-0">
                            <button type="button" className="btn rounded-pill" data-bs-dismiss="modal" aria-label="Close" id="application-close">
                                <svg xmlns="http://www.w3.org/2000/svg" height="16" viewBox="0 96 960 960" width="16" fill="var(--white)"><path d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" /></svg>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="quantum-apply">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <form onSubmit={handleSubmit}>
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="project_name" onChange={handleChange} value={values.project_name} />
                                                                <label htmlFor="">Project Name</label>
                                                            </div>
                                                            {errors.project_name && touched.project_name && (<span className="form_err">{errors.project_name}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="description" onChange={handleChange} value={values.description} />
                                                                <label htmlFor="">Small Description</label>
                                                            </div>
                                                            {errors.description && touched.description && (<span className="form_err">{errors.description}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="website" onChange={handleChange} value={values.website} />
                                                                <label htmlFor="">Website Link</label>
                                                            </div>
                                                            {errors.website && touched.website && (<span className="form_err">{errors.website}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="twitter" onChange={handleChange} value={values.twitter} />
                                                                <label htmlFor="">Twitter Link</label>
                                                            </div>
                                                            {errors.twitter && touched.twitter && (<span className="form_err">{errors.twitter}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="discord" onChange={handleChange} value={values.discord} />
                                                                <label htmlFor="">Discord Link</label>
                                                            </div>
                                                            {errors.discord && touched.discord && (<span className="form_err">{errors.discord}</span>)}
                                                        </div>

                                                    </div>

                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="supply" onChange={handleChange} value={values.supply} />
                                                                <label htmlFor="">Supply</label>
                                                            </div>
                                                            {errors.supply && touched.supply && (<span className="form_err">{errors.supply}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="mint_date" onChange={handleChange} value={values.mint_date} />
                                                                <label htmlFor="">Mint Date</label>
                                                            </div>
                                                            {errors.mint_date && touched.mint_date && (<span className="form_err">{errors.mint_date}</span>)}
                                                        </div>

                                                    </div>

                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="spots_type" onChange={handleChange} value={values.spots_type} />
                                                                <label htmlFor="">Submission For(WL,OG)</label>
                                                            </div>
                                                            {errors.spots_type && touched.spots_type && (<span className="form_err">{errors.spots_type}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <input type="text" className="form-control" name="spots_offered" onChange={handleChange} value={values.spots_offered} />
                                                                <label htmlFor="">Number of claimable spots</label>
                                                            </div>
                                                            {errors.spots_offered && touched.spots_offered && (<span className="form_err">{errors.spots_offered}</span>)}
                                                        </div>

                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="mb-3">
                                                            <div className="form-floating">
                                                                <select className="form-select" name="chain" onChange={handleChange} value={values.chain}>
                                                                    <option value="">Select Chain</option>
                                                                    <option value="aptos">Aptos</option>
                                                                </select>
                                                                <label htmlFor="floatingSelectGrid">Project based on*</label>
                                                                {errors.chain && touched.chain && (<span className="form_err">{errors.chain}</span>)}
                                                            </div>
                                                        </div>

                                                    </div>


                                                </div>


                                                <div className="submit mb-3">
                                                    {loading ?
                                                        <button className="btn" disabled>Please Wait!</button>
                                                        :
                                                        <input type="submit" className="btn" />
                                                    }

                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </React.Fragment >
    )
}