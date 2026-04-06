import footerContent from '../../api/footerData.json'
function Footer(){
  return(
    <footer className='footer-section'>
      <div className="container grid grid-three-cols">
        {footerContent.map((contactDetails,index)=>{
          return(
            <div className="footer-contact" key={index}>
              <div className="icon">
                {contactDetails.icon}
              </div>
              <div className="footer-contact-text">
                <p>{contactDetails.title}</p>
                <p>{contactDetails.title}</p>
                <p>{contactDetails.details}</p>
              </div>
            </div>
          )
        })}
      </div>

    </footer>
  )
}
export default Footer;