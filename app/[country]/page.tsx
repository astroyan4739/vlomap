import { notFound } from 'next/navigation'
import CityPageLayout from '@/components/CityPageLayout'

const VALID_COUNTRIES = ['taiwan', 'japan', 'uk']

export default async function CityPage({
  params,
}: {
  params: Promise<{ country: string }>
}) {
  const { country } = await params

  if (!VALID_COUNTRIES.includes(country)) {
    notFound()
  }

  return <CityPageLayout country={country} />
}
