import ServicePage from '../../components/ServicePage/ServicePage'
import { services } from '../../data/services'

function ERPPage() {
  const service = services.find(s => s.id === 'erp')
  return <ServicePage service={service} />
}

export default ERPPage

