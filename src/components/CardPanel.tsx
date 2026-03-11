'use client'

import { useReducer } from "react"
import Card from "./Card"

type RatingState = Map<string, number>

type Action =
  | { type: "setRating"; venue: string; rating: number }
  | { type: "removeVenue"; venue: string }

function ratingReducer(state: RatingState, action: Action): RatingState {

  switch (action.type) {

    case "setRating":
      const newState = new Map(state)
      newState.set(action.venue, action.rating)
      return newState

    case "removeVenue":
      const updatedState = new Map(state)
      updatedState.delete(action.venue)
      return updatedState

    default:
      return state
  }

}

export default function CardPanel() {

  const initialState: RatingState = new Map([
    ["The Bloom Pavilion", 0],
    ["Spark Space", 0],
    ["The Grand Table", 0]
  ])

  const [ratings, dispatch] = useReducer(ratingReducer, initialState)

  return (

    <div>

      <div className="flex justify-center gap-16">

        <Card
          venueName="The Bloom Pavilion"
          imgSrc="/img/bloom.jpg"
          rating={ratings.get("The Bloom Pavilion") || 0}
          onRatingChange={(r) =>
            dispatch({
              type: "setRating",
              venue: "The Bloom Pavilion",
              rating: r
            })
          }
        />

        <Card
          venueName="Spark Space"
          imgSrc="/img/sparkspace.jpg"
          rating={ratings.get("Spark Space") || 0}
          onRatingChange={(r) =>
            dispatch({
              type: "setRating",
              venue: "Spark Space",
              rating: r
            })
          }
        />

        <Card
          venueName="The Grand Table"
          imgSrc="/img/grandtable.jpg"
          rating={ratings.get("The Grand Table") || 0}
          onRatingChange={(r) =>
            dispatch({
              type: "setRating",
              venue: "The Grand Table",
              rating: r
            })
          }
        />

      </div>

      <div className="mt-10 text-center">

        {[...ratings.entries()].map(([venue, rating]) => (

          <div
            key={venue}
            data-testid={venue}
            className="cursor-pointer p-2"
            onClick={() =>
              dispatch({
                type: "removeVenue",
                venue: venue
              })
            }
          >

            {venue} Rating : {rating}

          </div>

        ))}

      </div>

    </div>

  )
}