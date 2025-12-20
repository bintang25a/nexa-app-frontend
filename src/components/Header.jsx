const Header = ({ handleLogout, text }) => {
  const today = new Date();
  const hari = today.toLocaleDateString("id-ID", { weekday: "long" });
  const tanggalLengkap = today.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header>
      <section>
        <h1>{text}</h1>
        <p>
          {hari}, <span>{tanggalLengkap}</span>
        </p>
      </section>
      <section>
        <button onClick={handleLogout}>Logout</button>
      </section>
    </header>
  );
};

export default Header;
