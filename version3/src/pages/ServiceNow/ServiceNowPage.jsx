import ServicePage from '../../components/ServicePage/ServicePage'
import { services } from '../../data/services'

function ServiceNowPage() {
  const service = services.find(s => s.id === 'servicenow')
  return <ServicePage service={service} />
}

export default ServiceNowPage

