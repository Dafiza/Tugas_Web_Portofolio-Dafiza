import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            Dafiza Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="vh-100 d-flex align-items-center justify-content-center bg-light text-center">
        <div className="container">
          <Image
            src="/Foto_Profile.jpg"
            alt="Dafiza Mutakin"
            width={180}
            height={180}
            className="rounded-circle shadow mb-3 animate__animated animate__fadeInDown"
          />
          <h1 className="fw-bold animate__animated animate__fadeInUp">
            {`Hi, I'm Dafiza Mutakin`}
          </h1>
          <p className="lead animate__animated animate__fadeInUp animate__delay-1s">
            Mahasiswa Informatika yang tertarik pada desain web dan teknologi.
          </p>
          <a
            href="#projects"
            className="btn btn-primary mt-3 animate__animated animate__fadeInUp animate__delay-2s"
          >
            Lihat Proyek Saya
          </a>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-5 bg-white">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Tentang Saya</h2>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <p className="text-center fs-5">
                Saya Dafiza Mutakin, seorang mahasiswa Informatika yang memiliki ketertarikan
                pada pengembangan web, teknologi, dan desain antarmuka. Saya berpengalaman dalam
                membangun website menggunakan Next.js, React, Bootstrap, dan Tailwind CSS.
              </p>
              <p className="text-center fs-5">
                Saat ini saya terus mengembangkan skill dalam front-end development dan berencana
                untuk memperdalam backend serta cloud technology di masa depan.
              </p>
              <p className="mt-3">
                📩 <a href="mailto:mutakindafis@gmail.com">mutakindafis@gmail.com</a><br />
                💻 <a href="https://github.com/Dafiza/Tugas_Web_Portofolio-Dafiza" target="_blank">GitHub Saya</a>
                </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
