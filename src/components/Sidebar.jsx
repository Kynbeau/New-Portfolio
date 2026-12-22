import { profile, CONTACT_EMAIL } from "../data/portfolio";
export function Resume() {
  return (
    <a href={profile.resume} download="Kent_Andrey_Aguhob_Resume.pdf">
      Download Resume
    </a>
  );
}
export default function Sidebar() {
  return (
    <div className="contact-links">
      <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
      <a href={profile.linkedin}>LinkedIn ↗</a>
      <a href={profile.github}>GitHub ↗</a>
      <Resume />
    </div>
  );
}
