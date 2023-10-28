import React, { useState, useEffect } from "react";
import AppRoutes from "./routes/index.jsx";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import { Toaster } from "./common/Toast.js";
import { useLocation } from "react-router-dom";
import ApiClass from "./api/api.js"
import './App.css';

function App() {
  const callapi = ["/"]
  const location = useLocation()
  //NFT Gallery
  const [loading, setLoading] = useState(false);
  const [nft_gallery_data, setGalleryData] = useState([])
  async function nft_gallery() {
    let response = await ApiClass.getRequest('v1/home/nft_get', false);
    setLoading(false)
    if (response?.data?.code == "5001") {
      return
    }
    if (response?.data?.code == "0000") {
      setGalleryData(response?.data?.data)
      return
    }
  }
  useEffect(() => {
    if (callapi.includes(location.pathname)) {
      nft_gallery()
    } else {
      setLoading(false)
    }
  }, [location]);
  //NFT Gallery
  return (

    <div id="App" className="">
      {loading ?
        <section className="loading-section">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-md-4">
                <div className="spinner-box">
                  <div className="pulse-container">
                    <div className="pulse-bubble pulse-bubble-1"></div>
                    <div className="pulse-bubble pulse-bubble-2"></div>
                    <div className="pulse-bubble pulse-bubble-3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        :
        <>
          <Nav />
          <AppRoutes home_data={nft_gallery_data} />
          <Toaster position="top-right" />
          <Footer />
        </>
      }
    </div>
  );
}

export default App;
