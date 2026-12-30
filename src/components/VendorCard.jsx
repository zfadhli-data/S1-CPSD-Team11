
import { Link } from 'react-router'

function VendorCard({ vendor }) {
  const vendorLogos = {
    'Barakah Cafe': '/images/barakah/barakah-cafe.png',
    'Haddif Western Chef': '/images/haddif/haddif-wetern-chef.png',
    'Kafe Hasan Basri': '/images/hasan/kafe-hasan-basri.png',
    'Pinggan Panas': '/images/pinggan/pinggan-panas.png',
    'Kafe Mahallah Zubair': '/images/zubair/kafe-mahallah-zubair.png',
  }

  const logo = vendorLogos[vendor.name]

  return (
    <Link to={`/vendor/${vendor.id}`} className="card vendor-card">
      <div className="thumb">
        {logo ? (
          <img
            src={logo}
            alt={`${vendor.name} logo`}
            className="vendor-logo"
          />
        ) : (
          vendor.name.charAt(0)
        )}
      </div>

      <div>
        <h3>{vendor.name}</h3>
        <p className="muted">{vendor.location}</p>
        <p className="muted">Open: {vendor.openHours}</p>
        <span className={vendor.isOpen ? 'status open' : 'status closed'}>
          {vendor.isOpen ? 'Open now' : 'Closed'}
        </span>
      </div>
    </Link>
  )
}

export default VendorCard
