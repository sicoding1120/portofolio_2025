import { ArrowUpRight } from 'lucide-react'

export default function ServiceCard ({ image }: { image: string }) {
  return (
    <div className='relative w-[280px] h-[350px] group cursor-pointer'>
      {/* BACK LAYER 1 */}
      <div
        className='absolute inset-0 rounded-3xl bg-white/10 
                      backdrop-blur-sm -top-2 transition-all duration-300
                      group-hover:-top-3 group-hover:bg-white/20'
      />

      {/* BACK LAYER 2 */}
      <div
        className='absolute inset-0 rounded-3xl bg-white/5 
                      backdrop-blur-sm -top-4 transition-all duration-300
                      group-hover:-top-5 group-hover:bg-white/10'
      />

      {/* CARD CONTENT */}
      <div
        className='relative w-full h-full rounded-3xl overflow-hidden bg-neutral-900 
                      shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl'
      >
        {/* IMAGE */}
        <img src={image} className='w-full h-full object-cover' alt='project' />

        {/* ARROW BUTTON */}
        <div
          className='absolute bottom-4 right-4 w-10 h-10 rounded-full 
                        bg-black/60 backdrop-blur-md flex items-center 
                        justify-center text-white transition duration-300
                        group-hover:bg-orange-500 group-hover:scale-110'
        >
          <ArrowUpRight size={20} />
        </div>
      </div>
    </div>
  )
}
