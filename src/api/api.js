import axios from "axios";

export default class ApiClass {

    static baseUrl = 'https://api.immutablelegends.com/';
    // static baseUrl = 'http://localhost:8080/';
    // static baseUrl = 'http://192.168.29.60:8080/';

    static postRequest(apiUrl, isToken = true, formData = null, headers = null, params = null) {
        return axios.post(this.baseUrl + apiUrl, formData, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 4001) {
                this.unauthenticateRedirect();
            }
        });
    }

    static getRequest(apiUrl, isToken = true, headers = null, params = null) {
        return axios.get(this.baseUrl + apiUrl, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 4001) {
                this.unauthenticateRedirect();
            }
        });
    }

    // ******************* LARAVEL API PUT REQUEST WITH IMAGE ************************ */
    static updateFormRequest(apiUrl, isToken = true, formData = null, headers = null, params = null) {
        baseParam = { "_method": "PUT" }
        if (params != null) {
            // var baseParam = $.extend(params, baseParam)
            var baseParam = Object.assign(params, baseParam)
        }
        return axios.post(this.baseUrl + apiUrl, formData, this.config(isToken, headers, baseParam)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 4001) {
                this.unauthenticateRedirect();
            }
        });
    }

    // ******************* LARAVEL API PUT REQUEST WITH APPLICATION JSON FORMAT ************************ 
    static updateRequest(apiUrl, isToken = true, formData = null, headers = null, params = null) {

        return axios.put(this.baseUrl + apiUrl, formData, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 4001) {
                this.unauthenticateRedirect();
            }
        });
    }

    // *********************************** LARAVEL API DELETE REQUEST *************************************************** 
    static deleteRequest(apiUrl, isToken = true, headers = null, params = null) {
        return axios.delete(this.baseUrl + apiUrl, this.config(isToken, headers, params)).then(result => {
            return result
        }).catch(error => {
            if (error.response.code == 4001) {
                this.unauthenticateRedirect();
            }
        })
    }

    // ******************************* CONFIGURATION OF HEADER AND PARAMETERS ******************************* 
    static config(isToken = true, headers = null, parameters = null) {
        var defaultHeaders = {
            Accept: "application/json"
        };
        var merge = {};
        if (isToken) {
            var token = { Authorization: "Bearer " + localStorage.getItem("token") }
            merge = Object.assign(defaultHeaders, token)
        }
        merge = Object.assign(defaultHeaders, headers)
        return {
            headers: merge,
            params: parameters
        }
    }

    // ********************************* UN[AUTHENTICATION] ERROR ************************************** 
    // static unauthenticateRedirect() {
    //     localStorage.removeItem('user'); // clear user data
    //     localStorage.removeItem('token'); // remove token
    //     // this.$store.commit('SET_USER', null);
    //     location.replace('/quantum'); // go to login page 
    // }

    // ********************************* NODE API GET REQUEST **************************************
    static getNodeRequest(apiUrl, isToken = true, headers = null, params = null) {
        return axios.get(this.nodeUrl + apiUrl, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 401) {
                this.unauthenticateRedirect();
            }
        });
    }

    // ********************************* NODE API POST REQUEST ************************************** 
    static postNodeRequest(apiUrl, isToken = true, formData = null, headers = null, params = null) {
        return axios.post(this.nodeUrl + apiUrl, formData, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 401) {
                this.unauthenticateRedirect();
            }
        });
    }

    //Update node 
    static putNodeRequest(apiUrl, isToken = true, formData = null, headers = null, params = null) {

        return axios.put(this.nodeUrl + apiUrl, formData, this.config(isToken, headers, params)).then(result => {
            return result;
        }).catch(error => {
            if (error.response.code == 401) {
                this.unauthenticateRedirect();
            }
        });
    }

}