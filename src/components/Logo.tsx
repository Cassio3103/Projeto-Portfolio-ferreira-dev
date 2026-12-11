import "../styles/logo.css"

export default function Logo() {
  return (
    <a href="#home" className="logo">
      {"<"}
      <span>ferreira.dev</span>
      {"/"}
      <span className="cursor">{">"}</span>
    </a>
  );
}
