import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Clock3,
  Compass,
  Heart,
  Home,
  Info,
  MapPin,
  Navigation,
  Search,
  SlidersHorizontal,
  Star,
  UtensilsCrossed,
  WalletCards,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { menus, stalls, type Category, type MenuItem, type Speed, type Stall } from './data'

type Page = 'home' | 'explore' | 'stall' | 'info'
type CrowdLevel = 'quiet' | 'moderate' | 'busy'
type PriceFilter = 'under15' | '15to20' | 'over20'
type SpeedFilter = Speed
type CategoryFilter = Category

interface CanteenStatus {
  time: string
  crowd: CrowdLevel
  label: string
}

const categories: Array<'Semua' | Category> = ['Semua', 'Nasi', 'Mie/Sup', 'Camilan', 'Minuman']

type MenuFilterProps = {
  category: CategoryFilter[]
  setCategory: (value: CategoryFilter[]) => void
  priceFilter: PriceFilter[]
  setPriceFilter: (value: PriceFilter[]) => void
  speedFilter: SpeedFilter[]
  setSpeedFilter: (value: SpeedFilter[]) => void
}

const speedLabels: Record<Speed, string> = {
  cepat: 'Sat-set',
  sedang: 'Sedang',
  lama: 'Lebih lama',
}

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)

function getCanteenStatus(): CanteenStatus {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
  const [hour, minute] = time.split(':').map(Number)
  const minutesAfterMidnight = hour * 60 + minute

  if (minutesAfterMidnight >= 12 * 60 && minutesAfterMidnight < 13 * 60) {
    return { time, crowd: 'busy', label: 'Ramai' }
  }
  if (minutesAfterMidnight >= 11 * 60 + 30 && minutesAfterMidnight < 13 * 60 + 30) {
    return {
      time,
      crowd: 'moderate',
      label: minutesAfterMidnight < 12 * 60 ? 'Mulai ramai' : 'Mulai lengang',
    }
  }
  return { time, crowd: 'quiet', label: 'Lengang' }
}

function useCanteenStatus(): CanteenStatus {
  const [status, setStatus] = useState(getCanteenStatus)

  useEffect(() => {
    const intervalId = window.setInterval(() => setStatus(getCanteenStatus()), 30_000)
    return () => window.clearInterval(intervalId)
  }, [])

  return status
}

function useAutoScroll<T extends HTMLElement>(itemCount: number, delayMs = 3000) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || itemCount <= 1) return

    let intervalId: ReturnType<typeof setInterval>
    
    const startSlide = () => {
      intervalId = setInterval(() => {
        if (!el) return
        const scrollMax = el.scrollWidth - el.clientWidth
        if (scrollMax <= 0) return
        if (el.scrollLeft >= scrollMax - 10) {
          el.scrollTo({ left: 0, behavior: 'smooth' })
        } else {
          const cardWidth = el.firstElementChild?.clientWidth || 280
          const gap = 10
          el.scrollBy({ left: cardWidth + gap, behavior: 'smooth' })
        }
      }, delayMs)
    }

    startSlide()

    const pauseSlide = () => clearInterval(intervalId)
    const resumeSlide = () => {
      clearInterval(intervalId)
      startSlide()
    }

    el.addEventListener('pointerenter', pauseSlide)
    el.addEventListener('pointerleave', resumeSlide)
    el.addEventListener('touchstart', pauseSlide, { passive: true })
    el.addEventListener('touchend', resumeSlide, { passive: true })

    return () => {
      clearInterval(intervalId)
      el.removeEventListener('pointerenter', pauseSlide)
      el.removeEventListener('pointerleave', resumeSlide)
      el.removeEventListener('touchstart', pauseSlide)
      el.removeEventListener('touchend', resumeSlide)
    }
  }, [itemCount, delayMs])

  return ref
}

function StallCard({
  stall,
  onOpen,
}: {
  stall: Stall
  onOpen: (stall: Stall) => void
}) {
  const getStallStatus = (stall: Stall) => {
    if (!stall.isOpen) return { label: 'Tutup', className: 'is-closed' }
    
    const now = new Date()
    // For demo purposes, let's assume it's 16:00
    // In a real app we'd parse now.getHours() and now.getMinutes()
    const currentMinutes = now.getHours() * 60 + now.getMinutes()
    
    const [closeHour, closeMinute] = stall.closeHour.split('.').map(Number)
    const closingTimeMinutes = closeHour * 60 + (closeMinute || 0)
    
    const minutesUntilClose = closingTimeMinutes - currentMinutes
    
    if (minutesUntilClose <= 0) {
      return { label: 'Tutup', className: 'is-closed' }
    } else if (minutesUntilClose <= 60) {
      return { label: 'Tutup sbt. lagi', className: 'is-closing' }
    }
    return { label: 'Buka', className: 'is-open' }
  }

  const status = getStallStatus(stall)

  return (
    <motion.article
      className="stall-card"
      whileTap={{ scale: 0.985, y: 1 }}
      onClick={() => onOpen(stall)}
    >
      <div className="stall-card__image-wrap">
        <img 
          className="stall-card__image" 
          src={stall.image} 
          alt={stall.name} 
         
          loading="lazy"
        />
        <span className={`status-dot ${status.className}`}>
          {status.label}
        </span>
      </div>
      <div className="stall-card__body">
        <div className="stall-card__title-row">
          <div>
            <h3>{stall.name}</h3>
            <p><MapPin size={13} /> {stall.location}</p>
          </div>
          <span className="stall-card__arrow"><ArrowUpRight size={17} /></span>
        </div>
        <div className="stall-card__meta">
          <span className={`speed-badge speed-badge--${stall.speed}`}>
            {stall.speed === 'cepat' ? <Zap size={13} fill="currentColor" /> : <Clock3 size={13} />}
            ±{stall.estimatedMinutes} mnt
          </span>
          <span className="rating"><Star size={13} fill="currentColor" /> {stall.rating}</span>
        </div>
      </div>
    </motion.article>
  )
}

function MenuCard({
  menu,
  stall,
  onOpenStall,
}: {
  menu: MenuItem
  stall: Stall
  onOpenStall: (stall: Stall) => void
}) {
  return (
    <motion.article className="menu-card" whileTap={{ scale: 0.985 }}>
      <img src={menu.image} alt={menu.name} loading="lazy" />
      <div className="menu-card__copy">
        <div className="menu-card__tags">
          {menu.signature && <span className="gold-tag">Signature</span>}
          {menu.bestseller && <span className="bestseller-tag">Best seller</span>}
        </div>
        <h3>{menu.name}</h3>
        <button className="stall-link" onClick={() => onOpenStall(stall)}>
          {stall.shortName} · {stall.location.split('·')[0].trim()}
        </button>
        <div className="menu-card__bottom">
          <strong>{formatRupiah(menu.price)}</strong>
          <span><Clock3 size={13} /> ±{menu.estimatedMinutes} mnt</span>
        </div>
      </div>
    </motion.article>
  )
}

function Randomizer({
  open,
  onClose,
  onOpenMenu,
}: {
  open: boolean
  onClose: () => void
  onOpenMenu: (menu: MenuItem) => void
}) {
  const [budget, setBudget] = useState(15000)
  const [result, setResult] = useState<MenuItem | null>(null)
  const [rolling, setRolling] = useState(false)

  const roll = () => {
    setRolling(true)
    setResult(null)
    const eligible = menus.filter((menu) => menu.price <= budget)
    window.setTimeout(() => {
      const pool = eligible.length ? eligible : menus
      setResult(pool[Math.floor(Math.random() * pool.length)])
      setRolling(false)
    }, 850)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            className="randomizer-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Pilihan makanan acak"
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Tutup">
              <X size={19} />
            </button>
            <div className={`gacha-cover ${rolling ? 'is-rolling' : ''}`}>
              <div className="cover-handle" />
              <div className="cover-dome">
                {rolling ? <UtensilsCrossed size={42} /> : <span>?</span>}
              </div>
              {result && !rolling && (
                <div className="confetti-container" style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', pointerEvents: 'none' }}>
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="confetti-piece"
                      initial={{ y: 20, x: 0, opacity: 1, scale: 0 }}
                      animate={{
                        y: -100 - Math.random() * 50,
                        x: (Math.random() - 0.5) * 150,
                        opacity: [1, 1, 0],
                        scale: [0, 1.5, 1],
                        rotate: Math.random() * 360
                      }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      style={{ position: 'absolute', top: '50%', left: '50%' }}
                    />
                  ))}
                </div>
              )}
            </div>
            <p className="eyebrow">PILIH ANGGARANMU</p>
            <h2>Ngapain mikir lama?</h2>
            <div className="budget-row" aria-label="Anggaran">
              {[10000, 15000, 20000, 25000].map((value) => (
                <button
                  key={value}
                  className={budget === value ? 'active' : ''}
                  onClick={() => {
                    setBudget(value)
                    setResult(null)
                  }}
                >
                  ≤ {value / 1000}k
                </button>
              ))}
            </div>
            {result ? (
              <motion.div
                className="random-result"
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <img src={result.image} alt={result.name} />
                <div>
                  <span>Hasil acakmu</span>
                  <h3>{result.name}</h3>
                  <p>{formatRupiah(result.price)} · ±{result.estimatedMinutes} menit</p>
                  <button onClick={() => onOpenMenu(result)}>
                    Lihat warung <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.div>
            ) : (
              <button className="roll-button" onClick={roll} disabled={rolling}>
                {rolling ? 'Sedang memilih...' : 'Acak pilihanku'}
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const canteenStatus = useCanteenStatus()
  const [showFirstVisitNotice] = useState(
    () => window.localStorage.getItem('kansas-first-visit-notice') !== 'shown',
  )
  const [selectedStall, setSelectedStall] = useState<Stall>(stalls[0])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<CategoryFilter[]>([])
  const [priceFilter, setPriceFilter] = useState<PriceFilter[]>([])
  const [speedFilter, setSpeedFilter] = useState<SpeedFilter[]>([])
  const [randomizerOpen, setRandomizerOpen] = useState(showFirstVisitNotice)
  const [saved, setSaved] = useState<string[]>([])

  useEffect(() => {
    if (showFirstVisitNotice) {
      window.localStorage.setItem('kansas-first-visit-notice', 'shown')
    }
  }, [showFirstVisitNotice])

  const openStall = (stall: Stall) => {
    setSelectedStall(stall)
    setPage('stall')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openRandomMenu = (menu: MenuItem) => {
    setRandomizerOpen(false)
    openStall(stalls.find((stall) => stall.id === menu.stallId) ?? stalls[0])
  }

  const filteredMenus = useMemo(() => {
    const rawSearch = search.trim().toLowerCase()
    // Simple synonym dictionary
    const synonyms: Record<string, string[]> = {
      'mie': ['bakmi', 'mi', 'noodle'],
      'bakmi': ['mie', 'mi', 'noodle'],
      'ayam': ['chick', 'chicken'],
      'nasi': ['rice'],
    }
    
    // Check if raw search matches any synonyms to expand the search terms
    const searchTerms = [rawSearch]
    Object.entries(synonyms).forEach(([key, values]) => {
      if (rawSearch.includes(key)) {
        values.forEach(v => searchTerms.push(rawSearch.replace(key, v)))
      }
    })

    return menus.filter((menu) => {
      const stall = stalls.find((item) => item.id === menu.stallId)!
      
      const searchMatch = !rawSearch || searchTerms.some(term => {
        // Simple fuzzy match logic (allows typos by checking if characters exist in order)
        const fuzzyMatch = (str: string, pattern: string) => {
          let patternIdx = 0
          let strIdx = 0
          while (patternIdx < pattern.length && strIdx < str.length) {
            if (pattern[patternIdx] === str[strIdx]) {
              patternIdx++
            }
            strIdx++
          }
          return patternIdx === pattern.length
        }
        
        const menuName = menu.name.toLowerCase()
        const stallName = stall.name.toLowerCase()
        return menuName.includes(term) || stallName.includes(term) || menu.tags.some(tag => tag.toLowerCase().includes(term)) || fuzzyMatch(menuName, term) || fuzzyMatch(stallName, term)
      })

      const categoryMatch = category.length === 0 || category.includes(menu.category)
      const priceMatch =
        priceFilter.length === 0 ||
        (priceFilter.includes('under15') && menu.price < 15000) ||
        (priceFilter.includes('15to20') && menu.price >= 15000 && menu.price <= 20000) ||
        (priceFilter.includes('over20') && menu.price > 20000)
      const stallSpeedMatch = speedFilter.length === 0 || speedFilter.includes(stall.speed)
      
      return searchMatch && categoryMatch && priceMatch && stallSpeedMatch
    })
  }, [search, category, priceFilter, speedFilter])

  const navigate = (nextPage: Page) => {
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleSaved = (id: string) => {
    setSaved((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')} aria-label="Kembali ke beranda">
          <span className="brand-mark"><UtensilsCrossed size={18} /></span>
          <span>
            <strong>Kansas</strong>
            <small>FIB UI Canteen</small>
          </span>
        </button>
        <button
          className={`busy-hours-pill crowd-${canteenStatus.crowd}`}
          onClick={() => navigate('info')}
          aria-label={`Pukul ${canteenStatus.time}, perkiraan kondisi kantin: ${canteenStatus.label}`}
        >
          <span className="live-dot" aria-hidden="true" />
          <strong>{canteenStatus.time} · {canteenStatus.label}</strong>
        </button>
      </header>

      <main>
        {page === 'home' && (
          <HomePage
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            priceFilter={priceFilter}
            setPriceFilter={setPriceFilter}
            speedFilter={speedFilter}
            setSpeedFilter={setSpeedFilter}
            filteredMenus={filteredMenus}
            onExplore={() => navigate('explore')}
            onStall={openStall}
          />
        )}
        {page === 'explore' && (
          <ExplorePage
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            priceFilter={priceFilter}
            setPriceFilter={setPriceFilter}
            speedFilter={speedFilter}
            setSpeedFilter={setSpeedFilter}
            filteredMenus={filteredMenus}
            onStall={openStall}
          />
        )}
        {page === 'stall' && (
          <StallPage
            stall={selectedStall}
            saved={saved.includes(selectedStall.id)}
            onBack={() => navigate('home')}
            onSave={() => toggleSaved(selectedStall.id)}
          />
        )}
        {page === 'info' && <InfoPage onStall={openStall} status={canteenStatus} />}
      </main>

      <nav className="bottom-nav" aria-label="Navigasi utama">
        <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>
          <Home size={20} /><span>Beranda</span>
        </button>
        <button className={page === 'info' ? 'active' : ''} onClick={() => navigate('info')}>
          <Compass size={20} /><span>Info</span>
        </button>
      </nav>

      <Randomizer
        open={randomizerOpen}
        onClose={() => setRandomizerOpen(false)}
        onOpenMenu={openRandomMenu}
      />
    </div>
  )
}

function MenuFilters({
  category,
  setCategory,
  priceFilter,
  setPriceFilter,
  speedFilter,
  setSpeedFilter,
}: MenuFilterProps) {
  const priceOptions: Array<[PriceFilter, string]> = [
    ['under15', '<15k'],
    ['15to20', '15–20k'],
    ['over20', '>20k'],
  ]
  const speedOptions: Array<[SpeedFilter, string]> = [
    ['cepat', '<5 mnt'],
    ['sedang', '5–10 mnt'],
    ['lama', '>10 mnt'],
  ]

  const toggleCategory = (item: CategoryFilter) => {
    if (category.includes(item)) {
      setCategory(category.filter((c) => c !== item))
    } else {
      setCategory([...category, item])
    }
  }

  const togglePrice = (item: PriceFilter) => {
    if (priceFilter.includes(item)) {
      setPriceFilter(priceFilter.filter((p) => p !== item))
    } else {
      setPriceFilter([...priceFilter, item])
    }
  }

  const toggleSpeed = (item: SpeedFilter) => {
    if (speedFilter.includes(item)) {
      setSpeedFilter(speedFilter.filter((s) => s !== item))
    } else {
      setSpeedFilter([...speedFilter, item])
    }
  }

  return (
    <>
      <div className="filter-group">
        <span className="filter-label">Kategori</span>
        <div className="category-row">
          {categories.filter(c => c !== 'Semua').map((item) => (
            <button key={item} className={category.includes(item as CategoryFilter) ? 'active' : ''} onClick={() => toggleCategory(item as CategoryFilter)}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group filter-group--grid">
        <div>
          <span className="filter-label">Harga</span>
          <div className="compact-pills">
            {priceOptions.map(([value, label]) => (
              <button
                key={value}
                className={priceFilter.includes(value) ? 'active' : ''}
                onClick={() => togglePrice(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="filter-label">Kecepatan</span>
          <div className="compact-pills">
            {speedOptions.map(([value, label]) => (
              <button
                key={value}
                className={speedFilter.includes(value) ? 'active' : ''}
                onClick={() => toggleSpeed(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function HomePage({
  search,
  setSearch,
  category,
  setCategory,
  priceFilter,
  setPriceFilter,
  speedFilter,
  setSpeedFilter,
  filteredMenus,
  onExplore,
  onStall,
}: MenuFilterProps & {
  search: string
  setSearch: (value: string) => void
  filteredMenus: MenuItem[]
  onExplore: () => void
  onStall: (stall: Stall) => void
}) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const hasActiveFilters =
    search.trim() !== '' ||
    category.length > 0 ||
    priceFilter.length > 0 ||
    speedFilter.length > 0
  const recommended = (hasActiveFilters ? filteredMenus : menus.filter((menu) => menu.bestseller)).slice(0, 10)
  const carouselRef = useAutoScroll<HTMLDivElement>(recommended.length)
  const resetFilters = () => {
    setSearch('')
    setCategory([])
    setPriceFilter([])
    setSpeedFilter([])
  }

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <h1>Anti bingung,<br /><em>anti antre di Kansas.</em></h1>
          <p>Semua info warung, harga terbaru, dan rekomendasi anak FIB dalam satu layar.</p>
        </div>
        <div className="hero-photo-scene">
          <img
            src="/kansas-illustration.webp"
            alt="Ilustrasi gedung Kansas FIB UI dengan pohon palem"
          />
          <span className="hero-sunlight" aria-hidden="true" />
          <span className="hero-leaf hero-leaf--one" aria-hidden="true" />
          <span className="hero-leaf hero-leaf--two" aria-hidden="true" />
          <span className="hero-location-label">KANSAS · FIB UI</span>
        </div>
      </section>

      <section className="search-area">
        <div className="search-row">
          <label className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari nasi, mie, jus..."
            />
            {search && (
              <button onClick={() => setSearch('')} aria-label="Hapus pencarian"><X size={16} /></button>
            )}
          </label>
          <button
            className="filter-button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-label={filtersOpen ? 'Tutup filter' : 'Buka filter'}
            aria-expanded={filtersOpen}
            aria-controls="home-filter-panel"
          >
            <SlidersHorizontal size={19} />
          </button>
        </div>
        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              id="home-filter-panel"
              className="home-filter-collapse"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              <div className="home-filter-panel">
                <MenuFilters
                  category={category}
                  setCategory={setCategory}
                  priceFilter={priceFilter}
                  setPriceFilter={setPriceFilter}
                  speedFilter={speedFilter}
                  setSpeedFilter={setSpeedFilter}
                />
                <div className="home-filter-panel__footer">
                  <span>{filteredMenus.length} menu ditemukan</span>
                  {hasActiveFilters && (
                    <button className="home-filter-reset" onClick={resetFilters}>Reset filter</button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span>{hasActiveFilters ? 'Menu pilihan filter' : 'Yang paling dicari'}</span>
            <h2>{hasActiveFilters ? 'Hasil filter' : 'Rekomendasi hari ini'}</h2>
          </div>
          <button onClick={onExplore}>Lihat semua</button>
        </div>
        {recommended.length > 0 ? (
          <div className="menu-carousel" ref={carouselRef}>
            {recommended.map((menu) => {
              const stall = stalls.find((item) => item.id === menu.stallId)!
              return <MenuCard key={menu.id} menu={menu} stall={stall} onOpenStall={onStall} />
            })}
          </div>
        ) : (
          <div className="empty-state">
            <UtensilsCrossed size={30} />
            <h3>Belum ketemu yang cocok?</h3>
            <p>Coba kata kunci atau filter lain, siapa tahu ada yang pas buat kamu.</p>
          </div>
        )}
      </section>

      <section className="section stall-section">
        <div className="section-heading">
          <div>
            <span>Eksplor Kansas</span>
            <h2>Warung populer</h2>
          </div>
          <button onClick={onExplore}>Semua warung</button>
        </div>
        <div className="stall-grid">
          {stalls.map((stall) => <StallCard key={stall.id} stall={stall} onOpen={onStall} />)}
        </div>
      </section>
    </>
  )
}

function ExplorePage({
  search,
  setSearch,
  category,
  setCategory,
  priceFilter,
  setPriceFilter,
  speedFilter,
  setSpeedFilter,
  filteredMenus,
  onStall,
}: {
  search: string
  setSearch: (value: string) => void
} & MenuFilterProps & {
  filteredMenus: MenuItem[]
  onStall: (stall: Stall) => void
}) {
  return (
    <div className="page explore-page">
      <div className="page-heading">
        <span>Menu lengkap</span>
        <h1>Jelajahi Kansas</h1>
      </div>
      <label className="search-box explore-search">
        <Search size={19} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama menu atau warung" />
        {search && <button onClick={() => setSearch('')} aria-label="Hapus pencarian"><X size={16} /></button>}
      </label>

      <MenuFilters
        category={category}
        setCategory={setCategory}
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        speedFilter={speedFilter}
        setSpeedFilter={setSpeedFilter}
      />

      <div className="results-heading">
        <strong>{filteredMenus.length} menu ditemukan</strong>
        <span>Urut: Rekomendasi</span>
      </div>
      <div className="explore-grid">
        {filteredMenus.map((menu) => {
          const stall = stalls.find((item) => item.id === menu.stallId)!
          return <MenuCard key={menu.id} menu={menu} stall={stall} onOpenStall={onStall} />
        })}
      </div>
      {filteredMenus.length === 0 && (
        <div className="empty-state">
          <UtensilsCrossed size={34} />
          <h3>Belum ketemu yang cocok?</h3>
          <p>Coba kata kunci atau filter lain, siapa tahu ada yang pas buat kamu.</p>
        </div>
      )}
    </div>
  )
}

function StallPage({
  stall,
  saved,
  onBack,
  onSave,
}: {
  stall: Stall
  saved: boolean
  onBack: () => void
  onSave: () => void
}) {
  const stallMenus = menus.filter((menu) => menu.stallId === stall.id)
  const signatures = stallMenus.filter((menu) => menu.signature)
  const signaturesRef = useAutoScroll<HTMLDivElement>(signatures.length)
  const popular = stallMenus.filter((menu) => menu.bestseller)

  return (
    <div className="page stall-page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> Kembali</button>
      <section className="stall-hero">
        <img src={stall.image} alt={stall.name} />
        <div className="stall-hero__shade" />
        <button className={`save-button ${saved ? 'saved' : ''}`} onClick={onSave} aria-label="Simpan warung">
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <div className="stall-hero__copy">
          <span className={`stall-status ${stall.isOpen ? 'open' : ''}`}>
            {stall.isOpen ? 'Buka sekarang' : 'Sedang tutup'}
          </span>
          <h1>{stall.name}</h1>
          <p>{stall.description}</p>
        </div>
      </section>

      <section className="stall-info-bar">
        <div><Clock3 size={17} /><span><small>Buka</small>{stall.openHour}–{stall.closeHour}</span></div>
        <div><Zap size={17} /><span><small>Saji</small>±{stall.estimatedMinutes} menit</span></div>
        <div><WalletCards size={17} /><span><small>Bayar</small>{stall.payments.join(' · ')}</span></div>
      </section>

      <a className="maps-button" href={stall.mapsUrl} target="_blank" rel="noreferrer">
        <Navigation size={18} /> Petunjuk Google Maps
      </a>

      {signatures.length > 0 && (
        <section className="section stall-menu-section">
          <div className="section-heading">
            <div><span>Favorit pengunjung</span><h2>Menu paling direkomendasikan</h2></div>
          </div>
          <div className="menu-carousel" ref={signaturesRef}>
            {signatures.map((menu) => (
              <article key={menu.id} className="signature-card">
                <img src={menu.image} alt={menu.name} />
                <span className="gold-tag">Signature</span>
                <h3>{menu.name}</h3>
                <p>{menu.portion}</p>
                <strong>{formatRupiah(menu.price)}</strong>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="section stall-menu-section">
        <div className="section-heading">
          <div><span>Daftar lengkap</span><h2>Menu & harga</h2></div>
        </div>
        <div className="menu-list">
          {stallMenus.map((menu) => (
            <article className="menu-list-row" key={menu.id}>
              <img src={menu.image} alt={menu.name} />
              <div>
                <h3>{menu.name}</h3>
                <p>{menu.portion}</p>
                {popular.includes(menu) && <span>Best seller</span>}
              </div>
              <aside>
                <strong>{formatRupiah(menu.price)}</strong>
                <small><Clock3 size={12} /> ±{menu.estimatedMinutes} mnt</small>
              </aside>
            </article>
          ))}
        </div>
      </section>

      <section className="section review-section">
        <div className="section-heading">
          <div><span>Dari pengunjung</span><h2>Ulasan singkat</h2></div>
          <button>Buka Maps</button>
        </div>
        <div className="review-strip">
          {[
            ['Google Maps', '“Ayamnya juicy, sambalnya mantap. Datang pas tidak jam makan langsung cepat.”', '@budi_eats'],
            ['TikTok', '“Hidden gem buat cari makan hemat di antara jadwal kuliah.”', '@anakfib_ui'],
            ['Google Maps', '“Porsinya pas dan pembayarannya mudah pakai QRIS.”', '@sarah.makan'],
          ].map(([platform, quote, creator], index) => (
            <article key={platform + index} className="review-card">
              <div>
                <div className="review-card__avatar">{platform === 'TikTok' ? '🎵' : 'G'}</div>
                <small>{platform === 'TikTok' ? 'Ulasan TikTok' : 'Ulasan Google Maps'}</small>
              </div>
              <p>{quote}</p>
              <div>
                <div className="review-stars">★★★★★</div>
                <small style={{display: 'block', marginTop: '4px', color: '#71806f', fontWeight: 'bold'}}>
                  {creator}
                </small>
                <a href="#" style={{display: 'inline-block', marginTop: '8px', fontSize: '10px', color: '#4270bc', textDecoration: 'none', fontWeight: 'bold'}}>
                  {platform === 'TikTok' ? 'Tonton di TikTok →' : 'Lihat di Maps →'}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function InfoPage({
  onStall,
  status,
}: {
  onStall: (stall: Stall) => void
  status: CanteenStatus
}) {
  const hours = [
    { time: '11.00', level: 'quiet', label: 'Sepi' },
    { time: '11.30', level: 'moderate', label: 'Mulai ramai' },
    { time: '12.00', level: 'busy', label: 'Puncak' },
    { time: '12.30', level: 'busy', label: 'Paling ramai' },
    { time: '13.00', level: 'moderate', label: 'Mendingan' },
    { time: '13.30', level: 'quiet', label: 'Sepi' },
  ]

  return (
    <div className="page info-page">
      <div className="page-heading">
        <span>Peta & antrean</span>
        <h1>Lebih mudah menemukan Kansas</h1>
      </div>

      <section className="crowd-card">
        <div className="crowd-card__heading">
          <div>
            <span>Ramalan hari ini</span>
            <h2>Jam ramai</h2>
          </div>
          <span className={`crowd-now crowd-now--${status.crowd}`}>
            <i /> {status.time} · {status.label}
          </span>
        </div>
        <div className="crowd-timeline">
          {hours.map((hour) => (
            <div className="crowd-point" key={hour.time}>
              <span className={`crowd-dot crowd-dot--${hour.level}`} />
              <small>{hour.time}</small>
              <b>{hour.label}</b>
            </div>
          ))}
        </div>
        <p><Zap size={15} /> Tip: Datang 11.00 atau setelah 13.00 untuk antrean lebih singkat.</p>
      </section>

      <section className="floor-section">
        <div className="section-heading">
          <div><span>Peta interaktif</span><h2>Lokasi warung</h2></div>
          <button><Navigation size={15} /> Jalur terdekat</button>
        </div>
        <div className="floor-plan">
          <div className="floor-plan__road" />
          <div className="floor-plan__garden floor-plan__garden--left">🌳</div>
          <div className="floor-plan__garden floor-plan__garden--right">🌳</div>
          {stalls.map((stall) => (
            <button
              key={stall.id}
              className={`map-pin map-pin--${stall.speed}`}
              style={{ left: `${stall.position.x}%`, top: `${stall.position.y}%` }}
              onClick={() => onStall(stall)}
              aria-label={`Lihat ${stall.name}`}
            >
              <span />
              <b>{stall.shortName}</b>
            </button>
          ))}
          <span className="entrance">Pintu masuk</span>
        </div>
        <div className="map-legend">
          <span><i className="fast" /> Sat-set &lt;5 mnt</span>
          <span><i className="medium" /> Sedang 5–10 mnt</span>
          <span><i className="slow" /> Lebih lama &gt;10 mnt</span>
        </div>
      </section>

      <section className="section info-help">
        <div>
          <MapPin size={22} />
          <div><small>Lokasi Kansas</small><strong>Gedung FIB UI, Depok</strong></div>
        </div>
        <a href="https://maps.google.com/?q=FIB+UI+Canteen+Kansas" target="_blank" rel="noreferrer">
          Buka Maps <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}

export default App

