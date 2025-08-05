import "./HeroSection.css";
import Button from "../button/Button";
import { TbMessageFilled } from "react-icons/tb";
import { IoCallSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

export default function HeroSection() {
  return (
    <section className="hero container">
      <div className="hero-contact">
        <div className="top-btn">
          <Button text="VIA SUPPORT CHAT" icon={<TbMessageFilled />} />
          <Button text="VIA CALL" icon={<IoCallSharp fontSize="24px" />} />
        </div>
        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<MdEmail fontSize="24px" />}
        />
        <form>
          <div className="form-control">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" />
          </div>
          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input type="text" id="email" />
          </div>
          <div className="form-control">
            <label htmlFor="text">Text</label>
            <textarea rows="8" id="text" />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Button text="SUBMIT" />
          </div>
        </form>
      </div>
      <div className="hero-image">
        <img src="/images/Service.svg" alt="service image" />
      </div>
    </section>
  );
}
