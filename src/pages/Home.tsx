import { MdLink } from "react-icons/md";
import { products } from "../products";

export default function Home() {
  return (
    <div className="container my-3">
      <div className="row g-4"> {/* add gutter between cards */}
        {products.map((product) => (
          <div key={product.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100"> {/* stretch card height */}
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ objectFit: "cover", height: "200px" }} // uniform image height
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text flex-grow-1">{product.description}</p>
                <a href={`/product/${product.id}`} className="btn btn-primary mt-auto">
                  View Product <MdLink />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
