function Contact(){
  const handleFormSubmit = (formData) => {
   
    const formInputData = Object.fromEntries(formData.entries());

    console.log(formInputData);
  };
  return(
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper">
        <form action={handleFormSubmit}>
        <input type="text" className="form-control" required autoComplete="false" placeholder="Enter the name" name="username"/>
        <input type="email" className="form-control" required autoComplete="false" placeholder="Enter the email" name="email"/>
        <textarea name="message" className="form-control" required id="" rows={10} placeholder="Enter the message"></textarea>
        <button type="submit">Send</button>

      </form>
      </div>
    </section>
  )
}
export default Contact;