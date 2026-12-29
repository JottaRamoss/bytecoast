import { asset } from '../data/site'

export default function Brand({ small = false, href = '#inicio' }: { small?: boolean; href?: string }) {
  return (
    <a className={`brand ${small ? 'brand-small' : ''}`} href={href} aria-label="ByteCoast, início">
      <span className="brand-mark" aria-hidden="true" style={{ backgroundImage: `url("${asset('brand-board.webp')}")` }} />
      <span>ByteCoast</span>
    </a>
  )
}
