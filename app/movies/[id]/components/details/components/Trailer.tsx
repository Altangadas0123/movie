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

export const Trailer = () => {
  return (
    <div className='flex'>
      <Dialog>
        <DialogTrigger>
          <Button
              variant="default"
              className="rounded-[10px] border border-[#FFFFFF33] bg-[#FFFFFF0D]"
            >
              <CalendarDays className="text-sm text-[#D4D4D8]" />
              Watch trailer
            </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            
            <iframe
              className="aspect-video w-full rounded-lg"
              // src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
              // title={`${title} trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}
