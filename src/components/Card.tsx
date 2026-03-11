'use client'

import Link from "next/link"
import InteractiveCard from "./InteractiveCard"
import Rating from "@mui/material/Rating"

type CardProps = {
  venueName: string
  imgSrc: string
  rating: number
  onRatingChange: (rating: number) => void
}

export default function Card({ venueName, imgSrc, rating, onRatingChange }: CardProps) {

  return (

    <InteractiveCard>

      <Link href="/booking">

        <img
          src={imgSrc}
          alt={venueName}
          className="w-full h-40 object-cover"
        />

        <div className="p-4 text-center font-bold text-lg text-purple-700">
          {venueName}
        </div>

      </Link>

      <div className="flex justify-center pb-4">

        <Rating
          sx={{ color: "#facc15" }}
          value={rating}
          onChange={(event, newValue) => {
            onRatingChange(newValue || 0)
          }}
          id={`${venueName} Rating`}
          name={`${venueName} Rating`}
          data-testid={`${venueName} Rating`}
        />

      </div>

    </InteractiveCard>

  )
}