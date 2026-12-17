import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ShieldCheck, X } from 'lucide-react'
import React from 'react'

export const Form = ({vipSeats, standardSeats, totalPrice, booking, setBooking}) => {
  return (
    <div className={`${booking ? "flex" : "hidden"} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-lg h-fit rounded-[14px]  flex-col gap-4 p-4 bg-[#171717]`}>

        <div className="flex flex-col gap-2">
          <div className='flex justify-between'>
            <h2 className="font-medium text-2xl text-[#FAFAFA]">You’re almost there.</h2>
            <Button 
              onClick={() => setBooking(false)}
              className={`w-7 h-7`}>
              <X />
            </Button>
          </div>
          
          <p className="text-sm text-[#A1A1A1]">Add your details to reserve these seats. No payment is collected in this learning app.</p>
        </div>

        <div className="flex flex-col rounded-[14px] border border-[#525252] p-4.25 bg-[#2626264D]">
          <p className='font-semibold text-sm text-[#FAFAFA] mb-1'>Resident Evil</p>
          <p className='text-xs text-[#A1A1A1] mb-4'>Fri,Nov 13,2026 · 10:00 · Seat D5, D6</p>
          <div className='h-8.25 flex border-t items-baseline-last justify-between border-[#525252]'>
            <p className='text-[#FAFAFA]'>{vipSeats.length + standardSeats.length} tickets</p>
            <p className='text-[#FAFAFA]'>₮ {totalPrice}</p>
          </div>
        </div>

        
        <div className="flex flex-col gap-4 h-fit w-full">
          <div className="flex flex-col justify-between">
            <p className='font-medium text-sm text-[#FAFAFA]'>Full name *</p>
            <Field>
              <FieldLabel htmlFor="input-field-username"></FieldLabel>
              <Input
                id="input-field-username"
                type="text"
                placeholder="Username"
              />
              <FieldDescription>
              </FieldDescription>
            </Field>
          </div>
          <div className="flex flex-col justify-between">
            <p className='font-medium text-sm text-[#FAFAFA]'>Phone number *</p>
            <Field>
              <FieldLabel htmlFor="input-field-username"></FieldLabel>
              <Input
                id="input-field-username"
                type="text"
                placeholder="99112233"
              />
              <FieldDescription>
                Enter your 8-digit phone number.
              </FieldDescription>
            </Field>
          </div>
          <div className="w-full h-12 flex justify-center items-center rounded-[10px] border border-[#000000] bg-[#E5E5E5] text text-[#171717]">
            <ShieldCheck />
            Confirm booking · ₮ 40,000</div>
          <p className='w-full flex justify-center text-[10px] text-[#A1A1A1]'>Keep your ticket link private. Your QR code is your entry pass.</p>
        </div>

      </div>
  )
}
