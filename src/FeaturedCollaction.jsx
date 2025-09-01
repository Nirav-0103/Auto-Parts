import React from "react";
import { Link } from "react-router-dom";
export default function FeaturedCollection() {
  return (
    <div className="clctn-main">
      <div className="container">
        <div className="title">
          <h2>
            Featured <i>Collection</i>
          </h2>
        </div>

        <div className="clctn-inner-main">
          {/* Top Items */}
          <div className="top-items">
            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn1.jpg" alt="perspiciatis unde" />
                </Link>
                <div className="text">
                  <span>perspiciatis unde</span>
                  <p>$111.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn2.jpg" alt="Brake Calipers" />
                </Link>
                <div className="text">
                  <span>Brake Calipers</span>
                  <p>$250.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn3.jpg" alt="Turbocharger" />
                </Link>
                <div className="text">
                  <span>Turbocharger</span>
                  <p>$201.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn4.jpg" alt="Alloy Wheel / Rim" />
                </Link>
                <div className="text">
                  <span>Alloy Wheel / Rim</span>
                  <p>$399.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Items */}
          <div className="item-bottam top-items">
            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn5.jpg" alt="Spark Plugs" />
                </Link>
                <div className="text">
                  <span>Spark Plugs</span>
                  <p>$350.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn6.jpg" alt="Headlights" />
                </Link>
                <div className="text">
                  <span>Headlights</span>
                  <p>$580.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn7.jpg" alt="Fuel Injectors" />
                </Link>
                <div className="text">
                  <span>Fuel Injectors</span>
                  <p>$411.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>

            <div className="item">
              <div className="item-inner">
                <Link to="/product">
                  <img src="./images/ctn8.jpg" alt="Steering Wheel" />
                </Link>
                <div className="text">
                  <span>UndeSteering Wheel</span>
                  <p>$299.00</p>
                  <a href="#">Add to Cart</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
