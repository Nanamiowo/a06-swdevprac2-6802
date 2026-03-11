'use client'

import { TextField, Button, Select, MenuItem } from "@mui/material"
import DateReserve from "@/components/DateReserve"

export default function BookingPage() {
  return (
    <main className="w-full p-10 flex flex-col items-center">

      <h1 className="text-3xl font-bold text-center mb-8">
        Venue Booking
      </h1>

      <form className="flex flex-col gap-16 w-96">

        <TextField
          variant="standard"
          name="Name-Lastname"
          label="Name-Lastname"
        />

        <TextField
          variant="standard"
          name="Contact-Number"
          label="Contact-Number"
        />

        <Select
          variant="standard"
          id="venue"
          defaultValue=""
        >
          <MenuItem value="Bloom">
            The Bloom Pavilion
          </MenuItem>

          <MenuItem value="Spark">
            Spark Space
          </MenuItem>

          <MenuItem value="GrandTable">
            The Grand Table
          </MenuItem>

        </Select>

        <DateReserve/>

        <Button
          variant="contained"
          name="Book Venue"
        >
          Book Venue
        </Button>

      </form>

    </main>
  )
}