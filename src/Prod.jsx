const Prod = () => {
  return (
    <div>
      <div className="prod-main">
        <div className="container">
          <div className="prod-inner-main">
            <div className="prod-item">
              <div className="prod-item-inner">
                <img src="./images/ad-block-4.jpg" alt="Ad-block" />
                <div className="text">
                  <span>
                    Engine
                    <p>Oils</p>
                  </span>
                  <strong>
                    Save upto
                    <b>50%</b>off
                  </strong>
                  <a href="#">Shop Now</a>
                </div>
              </div>
            </div>

            <div className="prod-item">
              <div className="prod-item-inner">
                <img src="./images/ad-block-5.jpg" alt="Ad-block" />
                <div className="text">
                  <span>
                    Custom &<p>Headlights</p>
                  </span>
                  <strong>
                    Save upto
                    <b>35%</b>off
                  </strong>
                  <a href="#">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prod;
