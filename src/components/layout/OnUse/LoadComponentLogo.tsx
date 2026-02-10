import Image from "next/image"

export const LogoLoading: React.FC = () => {
  return (
    <div className="min-h-screen w-full overflow-hidden flex items-center justify-center animate-in">
      <Image
        alt={"Logotipo do Freela AO"}
        src={'/placeholder.png'}
        width={200}
        height={200}
        className={`animate-pulse`}
      />
    </div>
  )
}