import ServicePage from '../../components/ServicePage/ServicePage'
import { services } from '../../data/services'

function SalesforcePage() {
  const service = services.find(s => s.id === 'salesforce')
  return <ServicePage service={service} />
}

export default SalesforcePage

