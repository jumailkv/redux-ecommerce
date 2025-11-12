import Carousel from "../components/Carousel";

function Home() {
  return (
    <div className="container mt-4 text-center">
      <section className=" container-2 offer bg-dark text-white text-center py-3" style={{borderRadius:"5px"}}>
  <h5> Big Shope Sale – Up to 50% OFF on all products! </h5>
</section>
      <Carousel/>
       <section className="py-5 bg-dark mt-4 category" style={{borderRadius:"5px"}}>
        <div className="container">
          <h2 className="text-center mb-4 text-white">Shop by Categories</h2>
          <div className="row">
            <div className="col-md-3">
              <div className="card text-center p-3">
                <h2 style={{color:"black"}}>MEN</h2>
                <img src="https://images.pexels.com/photos/34582209/pexels-photo-34582209.jpeg" className="card-img" alt="Men" />
                <div className="card-body">
                  <h5 className="card-title text-white">Mens-Shirt</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center p-3">
                <h2 style={{color:"black"}}>WOMEN</h2>
                <img src="https://images.pexels.com/photos/34584904/pexels-photo-34584904.jpeg" className="card-img" alt="Women" />
                <div className="card-body">
                  <h5 className="card-title text-white">Womens-Clothing</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center p-3">
                
                <h2 style={{color:"black"}}>ELECTRONICS</h2>
                <img src="https://images.pexels.com/photos/1337247/pexels-photo-1337247.jpeg" className="card-img" alt="Electronics" />
                <div className="card-body">
                  <h5 className="card-title text-white">Electronics</h5>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center p-3">
                
                <h2 style={{color:"black"}}>GROCERY</h2>
                <img src="https://images.pexels.com/photos/4462786/pexels-photo-4462786.jpeg" className="card-img" alt="Grocery" />
                <div className="card-body">
                  <h5 className="card-title text-white">Grocery</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
  
}

export default Home;