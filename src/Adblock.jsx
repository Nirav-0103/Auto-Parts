const Adblock = () => {
  return (
    <div>
      <div className="ad-main">
        <div className="ad-inner-main">
          <div className="ad-item-1">
            <div className="ad-item-inner">
              <img src="./images/ad-1.jpg" alt="ad-block" />
              <div className="txt">
                <p>Low Prices Guarantee</p>
                <span>
                  
                  Interior <strong>Parts </strong>
                </span>
                <a href="">shop now</a>
              </div>
            </div>
          </div>

          <div className="ad-item-2">
            <div className="ad-item-inner">
              <img src="./images/ad-2.jpg" alt="" />
              <div className="txt">
                <p>Best Selling Item</p>
                <span>
                  {" "}
                  Exhaust Gas <strong>System </strong>
                </span>
                <a href="">shop now</a>
              </div>
            </div>
          </div>

          <div className="ad-item-3">
            <div className="ad-item-inner">
              <img src="./images/ad-3.jpg" alt="" />
              <div className="txt">
                <p>Next Level Collection</p>
                <span>
                  {" "}
                  Wheels & <strong>Tires</strong>
                </span>
                <a href="">shop now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adblock;
