import Banner from "@/components/Banner"
import CardPanel from "@/components/CardPanel"

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-10">

      <Banner/>

      <h1 className="text-3xl font-bold text-center mb-10">
        Venue Booking
      </h1>

      <CardPanel/>

    </main>
  )
}