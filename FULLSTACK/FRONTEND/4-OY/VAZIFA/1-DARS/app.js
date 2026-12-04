const { useState, createElement: h, Fragment } = React

/* ---------------- Ma'lumotlar ---------------- */
const navLinks = [
  { label: 'Bosh sahifa', href: '#bosh-sahifa' },
  { label: 'Kitoblar', href: '#kitoblar' },
  { label: 'Aksiyalar', href: '#aksiyalar' },
  { label: 'Kontaktlar', href: '#kontaktlar' },
]

const features = [
  {
    icon: 'IMAGES/icon-cursor.svg',
    title: 'Oson buyurtma qilish',
    text: 'Akademnashr.uz saytidan o’zingizga yoqqan kitobni sodda usulda buyurtma qila olasiz.',
  },
  {
    icon: 'IMAGES/icon-sparkles.svg',
    title: 'Eng sara kitoblar',
    text: 'Trenddagi eng ommabop, turli auditoriyalarga mo’ljallangan har xil janrdagi kitoblarni topa olasiz.',
  },
  {
    icon: 'IMAGES/icon-bolt.svg',
    title: 'Tez yetkazib berish',
    text: 'O’zbekistonning ixtiyoriy hududiga 3 ish kuni ichida, xalqaro buyurtmalarni 10 ish kuni ichida yetkazib beriladi.',
  },
]

const footerColumns = [
  ['Bosh sahifa', 'Kitoblar', 'Aksiyalar', 'Yangiliklar', 'Kontaktlar'],
  [
    'Ilmiy nashrlar',
    'Ilmiy-ommabop nashrlar',
    'Ma’rifiy nashrlar',
    'Lug’atlar',
    'Adabiy-badiiy nashrlar',
    'Abituriyentlar uchun',
    'Bolalar uchun',
  ],
  ['Ko’p so’raladigan savollar', 'Yetkazib berish haqida', 'To’lov usullari haqida'],
  ['Bo’sh ish o’rinlari', 'Biz bilan bog’lanish', 'Maxfiylik nizomi'],
]

const socials = [
  { name: 'Telegram', icon: 'IMAGES/icon-telegram.svg' },
  { name: 'Facebook', icon: 'IMAGES/icon-facebook.svg' },
  { name: 'Instagram', icon: 'IMAGES/icon-instagram.svg' },
]

/* ---------------- Komponentlar ---------------- */
function Logo() {
  return h(
    'a',
    { className: 'logo', href: '#bosh-sahifa' },
    h('img', { src: 'IMAGES/logo.png', alt: 'Akademnashr logotipi', width: 38, height: 60 }),
    h('span', { className: 'logo__text' }, 'Akadem', h('span', null, 'nashr'))
  )
}

function Header() {
  const [active, setActive] = useState(navLinks[0].href)

  return h(
    'header',
    { className: 'site-header' },
    h('div', { className: 'site-header__cap' }),
    h(
      'div',
      { className: 'site-header__content' },
      h(
        'nav',
        { className: 'container sitenav' },
        h(Logo),
        h(
          'div',
          { className: 'sitenav__list' },
          h(
            'ul',
            { className: 'sitenav__links' },
            navLinks.map((link) =>
              h(
                'li',
                { key: link.href },
                h(
                  'a',
                  {
                    href: link.href,
                    className: 'sitenav__link' + (active === link.href ? ' is-active' : ''),
                    onClick: () => setActive(link.href),
                  },
                  link.label
                )
              )
            )
          ),
          h('a', { className: 'btn', href: '#aksiyalar' }, 'Ro’yxatdan o’tish')
        )
      )
    )
  )
}

function Hero() {
  return h(
    'section',
    { className: 'hero', id: 'bosh-sahifa' },
    h('div', { className: 'hero__bg' }),
    h(
      'div',
      { className: 'container hero__inner' },
      h(
        'div',
        { className: 'hero__content' },
        h('div', { className: 'line' }),
        h('h1', { className: 'hero__heading' }, 'Pythonda dasturlash asoslari'),
        h(
          'p',
          { className: 'hero__text' },
          'Dasturlash asoslariga oid o‘zbek tilidagi ilk eng mukammal qo‘llanma. Kitobning har bir bo‘limi uchun maxsus video darslar yozilgan bo‘lib, ularga kitobda ko‘rsatilgan QR kod orqali o‘tish mumkin.'
        ),
        h('a', { className: 'btn', href: '#kitoblar' }, 'Buyurtma berish')
      ),
      h('img', {
        className: 'hero__book',
        src: 'IMAGES/python-book.jpg',
        alt: 'Anvar Narzullayev — Pythonda dasturlash asoslari kitobi',
        width: 510,
        height: 510,
      })
    )
  )
}

function Features() {
  return h(
    'section',
    { className: 'features', id: 'kitoblar' },
    h(
      'div',
      { className: 'container' },
      h('div', { className: 'line' }),
      h(
        'h2',
        { className: 'features__heading' },
        'Nega aynan',
        h('br'),
        'Akademnashr?'
      ),
      h(
        'ul',
        { className: 'features__list' },
        features.map((item) =>
          h(
            'li',
            { className: 'feature', key: item.title },
            h(
              'div',
              { className: 'feature__icon' },
              h('img', { src: item.icon, alt: item.title, width: 56, height: 56 })
            ),
            h(
              'div',
              { className: 'feature__body' },
              h('h3', { className: 'feature__title' }, item.title),
              h('p', { className: 'feature__text' }, item.text)
            )
          )
        )
      )
    )
  )
}

function Sale() {
  return h(
    'section',
    { className: 'sale', id: 'aksiyalar' },
    h(
      'div',
      { className: 'container sale__wrap' },
      h(
        'div',
        { className: 'sale__card' },
        h(
          'div',
          { className: 'sale__content' },
          h(
            'h2',
            { className: 'sale__heading' },
            'Bolalar kitoblari uchun',
            h('br'),
            'ajoyib aksiya!'
          ),
          h(
            'div',
            { className: 'sale__info' },
            h(
              'p',
              null,
              'Ertaklar, she’rlar, sarguzasht asarlar, fikrlashni o’stirish uchun turli mashq qo’llanmalari va komikslar.'
            ),
            h(
              'p',
              null,
              'Aksiyadagi eng katta to’plamda ',
              h('b', null, '50 ta kitob'),
              'ni ',
              h('b', null, '350 ming'),
              ' so’mga (aslida 383 ming so’m) sotib olishingiz mumkin.'
            )
          ),
          h('a', { className: 'btn', href: '#kontaktlar' }, 'Buyurtma berish')
        )
      ),
      h('img', {
        className: 'sale__img',
        src: 'IMAGES/sale-books.jpg',
        alt: 'Bolalar kitoblari to’plami',
        width: 440,
        height: 440,
      })
    )
  )
}

function Footer() {
  return h(
    'footer',
    { className: 'site-footer', id: 'kontaktlar' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'site-footer__top' },
        h(Logo),
        h(
          'ul',
          { className: 'socials' },
          socials.map((s) =>
            h(
              'li',
              { key: s.name },
              h(
                'a',
                { href: '#', className: 'socials__link', 'aria-label': s.name },
                h('img', { src: s.icon, alt: s.name, width: 24, height: 24 })
              )
            )
          )
        )
      ),
      h('hr', { className: 'site-footer__divider' }),
      h(
        'div',
        { className: 'site-footer__bottom' },
        footerColumns.map((col, i) =>
          h(
            'ul',
            { className: 'footer-links', key: i },
            col.map((label) =>
              h(
                'li',
                { key: label },
                h('a', { href: '#', className: 'footer-link' }, label)
              )
            )
          )
        )
      )
    )
  )
}

function App() {
  return h(
    Fragment,
    null,
    h(Header),
    h('main', null, h(Hero), h(Features), h(Sale)),
    h(Footer)
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App))
