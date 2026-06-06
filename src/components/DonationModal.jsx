import { useEffect } from "react";

function DonationModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal modal--donation"
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <h2 id="donation-title" className="modal__title">
          Ways to Support Amani
        </h2>
        <div className="modal__body">
          <div className="donation-methods">
            {/* Mobile Money */}
            <div className="donation-method">
              <h3 className="donation-method__title">💳 Mobile Money Transfer</h3>
              <p className="donation-method__text">
                Send funds directly via mobile payment
              </p>
              <div className="donation-method__details">
                <p><strong>Payment Number:</strong></p>
                <p className="donation-code">+254 729 659 983</p>
                <p className="donation-note">M-Pesa,Equity Bank</p>
              </div>
            </div>

            {/* Bank Transfer */}
            <div className="donation-method">
              <h3 className="donation-method__title">🏦 Bank Transfer</h3>
              <p className="donation-method__text">
                Direct deposit to our organization account
              </p>
              <div className="donation-method__details">
                <p><strong>Account Name:</strong> Amani Village of Hope</p>
                <p><strong>Account Number:</strong> 0123456789</p>
                <p><strong>Bank:</strong> Equity Bank Kenya</p>
              </div>
            </div>

            {/* In-Kind Donations */}
            <div className="donation-method">
              <h3 className="donation-method__title">🎁 In-Kind Donations</h3>
              <div className="donation-method__items">
                <div className="donation-item">
                  <h4>🍽️ Foodstuffs</h4>
                  <ul className="donation-item__list">
                    <li>Rice, beans, maize flour</li>
                    <li>Cooking oil, salt, sugar</li>
                    <li>Fresh vegetables & fruits</li>
                    <li>Milk, eggs, protein sources</li>
                  </ul>
                </div>
                <div className="donation-item">
                  <h4>👕 Clothing & Essentials</h4>
                  <ul className="donation-item__list">
                    <li>New or gently used clothing</li>
                    <li>School uniforms</li>
                    <li>Shoes and socks</li>
                    <li>Blankets and bedding</li>
                  </ul>
                </div>
              </div>
              <p className="donation-method__contact">
                <strong>Contact for in-kind donations:</strong><br />
                📧 donations@amanivillage.org<br />
                📞 +254 712 345 678
              </p>
            </div>

            {/* Online Donation */}
            <div className="donation-method">
              <h3 className="donation-method__title">💻 Online Donation</h3>
              <p className="donation-method__text">
                Secure online giving through our payment partner
              </p>
              <button 
                className="donation-method__button btn btn--primary"
                onClick={() => window.open("https://paypal.me/amanivillage", "_blank")}
              >
                Donate Now via PayPal
              </button>
            </div>

            {/* Contact Info */}
            <div className="donation-method donation-method--contact">
              <h3 className="donation-method__title">📧 Get in Touch</h3>
              <p>
                For questions or special donations, please reach out to us:
              </p>
              <p>
                <strong>Email:</strong> <a href="mailto:info@amanivillage.org">info@amanivillage.org</a><br />
                <strong>Phone:</strong> <a href="tel:+254712345678">+254 712 345 678</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonationModal;
