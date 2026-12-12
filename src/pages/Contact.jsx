import { Contact } from "../components/sections/Contact";
import { ArrowLeft } from "lucide-react";
export const ContactPage = ({ setRoute }) => (
  <main>
    <div className="shell py-6">
      <button
        className="link"
        onClick={() => {
          setRoute("home");
          window.scrollTo({ top: 0, behavior: "instant" });
        }}
      >
        <ArrowLeft /> Back to home
      </button>
    </div>
    <Contact standalone />
  </main>
);
