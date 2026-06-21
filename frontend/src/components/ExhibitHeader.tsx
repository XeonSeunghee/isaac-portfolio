interface Props {
  num: string
  title: string
  sub?: string
}

export default function ExhibitHeader({ num, title, sub }: Props) {
  return (
    <div className="flex items-stretch border-b-2 border-black shrink-0">
      <div className="bg-accent px-4 py-3 flex items-center justify-center border-r-2 border-black min-w-[3.5rem]">
        <span className="font-mono text-xl font-black">{num}</span>
      </div>
      <div className="flex flex-col justify-center px-5 py-3 flex-1 min-w-0">
        <h3 className="font-mono font-black uppercase tracking-widest leading-none
                       text-[clamp(0.9rem,2.2vw,1.4rem)]">
          {title}
        </h3>
        {sub && (
          <p className="font-mono text-[11px] opacity-40 mt-0.5 uppercase tracking-widest truncate">{sub}</p>
        )}
      </div>
      <div className="hidden md:flex items-center pr-5">
        <div className="w-3 h-3 border-2 border-black" />
      </div>
    </div>
  )
}
