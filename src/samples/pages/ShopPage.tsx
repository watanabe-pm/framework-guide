import type { FormEvent } from 'react'
import { useState } from 'react'
import type { Kit } from '../kits/types'
import { BeanBag } from './art'

const products = [
  { id: 'kuro', name: '黒猫しのび足', roast: '深煎り', price: 1480, text: '気づくとそばにいる、静かな苦み。', fur: '#4a4543', bag: '#d9a441' },
  { id: 'cha', name: '茶トラの二度寝', roast: '中煎り', price: 1320, text: '朝に飲んでも、もう一度眠れそうなやさしさ。', fur: '#dd9148', bag: '#7d4a32' },
  { id: 'shiro', name: '白猫の知らんぷり', roast: '浅煎り', price: 1380, text: 'つんとした酸味。でも後味は甘えん坊。', fur: '#f6f1ea', bag: '#5f8575' },
  { id: 'hachi', name: 'ハチワレ真夜中の運動会', roast: '深煎り', price: 1620, text: '午前3時の全力疾走を思わせる力強さ。', fur: '#f6f1ea', patch: '#4a4543', bag: '#a94f3d' },
  { id: 'mike', name: 'ミケの三色ブレンド', roast: '中煎り', price: 1550, text: '3種の豆が、けんかせず同じ箱に収まりました。', fur: '#f3e3cf', patch: '#c9772f', bag: '#4c6285' },
  { id: 'sabi', name: 'さび猫のひなたぼっこ', roast: '浅煎り', price: 1280, text: '日の当たる窓辺のような、軽い香り。', fur: '#8a5f45', patch: '#4a3a33', bag: '#c98a8a' },
]
const all = 'すべて'
const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`

export function ShopPage({ kit: K }: { kit: Kit }) {
  const [roast, setRoast] = useState(all)
  const [cart, setCart] = useState<Record<string, number>>({})
  const [error, setError] = useState('')
  const [ordered, setOrdered] = useState('')

  const items = products.filter((p) => cart[p.id] > 0)
  const count = items.reduce((n, p) => n + cart[p.id], 0)
  const change = (id: string, by: number) => {
    setOrdered('')
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + by }))
  }
  const order = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = String(new FormData(e.currentTarget).get('name') ?? '').trim()
    if (!name) return setError('お名前を入力してください')
    setError('')
    setCart({})
    setOrdered(name)
  }

  return (
    <K.Page brand="にゃんばい豆店" right={<K.LinkButton href="#cart">カート {count}点</K.LinkButton>}>
      <K.Section title="コーヒー豆">
        <K.Choice label="焙煎の深さ" options={[all, '浅煎り', '中煎り', '深煎り']} value={roast} onChange={setRoast} />
        <K.Grid columns={3}>
          {products.filter((p) => roast === all || p.roast === roast).map((p) => (
            <K.Card
              key={p.id} title={p.name} media={<BeanBag fur={p.fur} patch={p.patch} bag={p.bag} />}
              footer={<><K.Text strong>{yen(p.price)}</K.Text><K.Button label={`${p.name}をカートに入れる`} onClick={() => change(p.id, 1)}>カートに入れる</K.Button></>}
            >
              <K.Row><K.Badge>{p.roast}</K.Badge></K.Row>
              <K.Text>{p.text}</K.Text>
            </K.Card>
          ))}
        </K.Grid>
      </K.Section>
      <K.Section id="cart" title="カート">
        {ordered && <K.Notice>{ordered}さん、ご注文ありがとうございます。箱は猫が先に使うかもしれません（見本のため、注文はされません）</K.Notice>}
        {items.length === 0 ? (
          <K.Text muted>カートは空です。猫が入るにはちょうどよい大きさです。</K.Text>
        ) : (
          <>
            <K.Rows
              rows={items.map((p) => [
                p.name,
                <K.Row between key={p.id}>
                  <K.Row>
                    <K.Button small secondary label={`${p.name}を1つ減らす`} onClick={() => change(p.id, -1)}>−</K.Button>
                    <span>{cart[p.id]}</span>
                    <K.Button small secondary label={`${p.name}を1つ増やす`} onClick={() => change(p.id, 1)}>＋</K.Button>
                  </K.Row>
                  <span>{yen(p.price * cart[p.id])}</span>
                </K.Row>,
              ])}
            />
            <K.Text strong>合計 {yen(items.reduce((n, p) => n + p.price * cart[p.id], 0))}</K.Text>
            <K.Form onSubmit={order}>
              <K.Field name="name" label="お名前" error={error} />
              <K.Button type="submit">注文する</K.Button>
            </K.Form>
          </>
        )}
      </K.Section>
    </K.Page>
  )
}
