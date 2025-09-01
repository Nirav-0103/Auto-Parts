import React from "react";

const Service = () => {
  return (
    <div>
      <div className="serv-main">
        <div className="container">
          <div className="serv-inner-main">
            <div className="item">
              <div className="item-inner">
                <div className="icon">
                <img src="./images/online-support.png" alt="shipping" />
                </div>
                <div className="text">
                  <h3>24/7 Online Support </h3>
                  <p>Trained staffs are ready to help 24/7</p>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="item-inner">
                <div className="icon">
                <img src="./images/money-back.png" alt="secure payment" />
                </div>
                <div className="text">
                  <h3>Money Back Guarantee </h3>
                  <p>100% money back guarantee</p>
                </div>
              </div>
            </div>
            <div className="item">
              <div className="item-inner">
                <div className="icon">
                <img src="./images/free-shipping.png" alt="support" />
                </div>
                <div className="text">
                  <h3>Free Shipping & Return </h3>
                  <p>Free shipping on all orders over $100</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Service;
