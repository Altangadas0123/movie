"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CalendarDays } from "lucide-react"

type Video = {
  key: string
  name?: string
  site?: string
  type?: string
  official?: boolean
}

type TrailerProps = {
  title: string
  videos?: Video[]
}

export const Trailer = ({ title, videos = [] }: TrailerProps) => {
  const trailer =
    videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official,
    ) ??
    videos.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    ) ??
    videos.find((video) => video.site === "YouTube" && video.type === "Teaser") ??
    videos.find((video) => video.site === "YouTube")

  return (
    <div className='flex'>
      <Dialog>
        <DialogTrigger>
          <Button
            variant="default"
            disabled={!trailer}
            className="rounded-[10px] border border-[#FFFFFF33] bg-[#000000c0] hover:bg-[#2c2c2cc0] text-[#D4D4D8] dark:bg-[#FFFFFF33] dark:hover:bg-[#2c2c2cc0]"
          >
            <CalendarDays className="text-sm text-[#D4D4D8]" />
            Watch trailer
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>{title} trailer</DialogTitle>
            <DialogDescription className="sr-only">
              {trailer?.name ?? `${title} trailer video`}
            </DialogDescription>

            {trailer && (
            <iframe
              className="aspect-video w-full rounded-lg"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}?autoplay=1&rel=0`}
              title={`${title} trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            )}
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}
