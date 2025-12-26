import { Navbar, Main, Product, Footer } from "../components";
import DemoTransaction from "../components/DemoTransaction";

function Home() {
  return (
    <>
      <Navbar />
      <Main />
      <div className="container my-5">
        <div className="row">
          <div className="col-md-6 mx-auto">
            <DemoTransaction />
          </div>
        </div>
      </div>
      <Product />
      <Footer />
    </>
  )
}

export default Home;