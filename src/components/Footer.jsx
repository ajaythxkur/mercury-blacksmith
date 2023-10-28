import React from "react";
function Footer({ path }) {
  const more_links = [
    {
      name: "Subber",
      link: "https://www.subber.xyz/immutable-legends"
    },
    {
      name: "Crew3",
      link: "https://crew3.xyz/c/immutablelegends/invite/YgZQDatxW9ulLfBDBzWFi"
    }
  ]
  return (
    <>
      <footer className={`navbar navbar-light bg-light ${path != '/' ? 'not-home' : ''}`}>
        <div className="container-fluid justify-content-center">
          <div>
            <p className="text-center mb-0" style={{ color: "var(--white)" }}>More Links:</p>
            <div className="d-flex gap-3">
              {
                more_links?.map((v, i) => {
                  return (
                    <a href={v.link} target="blank" style={{ color: "var(--white)" }} key={i}>{v.name}</a>
                  )
                })
              }
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
export default Footer;
