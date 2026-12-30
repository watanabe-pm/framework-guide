import type { FormEvent } from 'react'
import { useState } from 'react'
import type { Kit } from '../kits/types'
import { CatInCup } from './art'

const menu = [
  { name: '香箱ブレンド', price: '480円', text: '前足をしまった猫のように、角のない丸い味。', tag: '看板' },
  { name: '猫舌カフェオレ', price: '550円', text: '最初からぬるめ。ふうふうしなくて大丈夫です。', tag: 'ぬるめ' },
  { name: 'へそ天プリン', price: '420円', text: '油断しきった、かためのプリン。', tag: '1日9個' },
]

export function SitePage({ kit: K }: { kit: Kit }) {
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})
  const [sent, setSent] = useState('')

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const next = {
      name: name ? undefined : 'お名前を入力してください',
      message: String(data.get('message') ?? '').trim() ? undefined : '内容を入力してください',
    }
    setErrors(next)
    if (next.name || next.message) return setSent('')
    setSent(name)
    e.currentTarget.reset()
  }

  return (
    <K.Page brand="喫茶のびのびしっぽ亭" links={[{ label: 'メニュー', href: '#menu' }, { label: '営業案内', href: '#info' }, { label: 'お問い合わせ', href: '#contact' }]}>
      <K.Hero
        title="コーヒーは熱め、接客は気まぐれ。"
        text="看板猫のミケが、気が向いたときだけお出迎えする小さな喫茶店です。"
        art={<CatInCup fur="#f3e3cf" patch="#c9772f" />}
        action={<K.LinkButton href="#menu">メニューを見る</K.LinkButton>}
      />
      <K.Section id="menu" title="メニュー">
        <K.Grid columns={3}>
          {menu.map((m) => (
            <K.Card key={m.name} title={m.name} footer={<><K.Text strong>{m.price}</K.Text><K.Badge>{m.tag}</K.Badge></>}>
              <K.Text>{m.text}</K.Text>
            </K.Card>
          ))}
        </K.Grid>
      </K.Section>
      <K.Section id="info" title="営業案内">
        <K.Rows
          rows={[
            ['営業時間', '10時〜18時（14時ごろは店員も猫も眠くなります）'],
            ['定休日', '水曜日と、よく晴れてひなたぼっこ日和の日'],
            ['席数', '12席（うち1席は、だいたいミケが使用中）'],
            ['お願い', '寝ている猫は起こさず、お会計は小声でお願いします'],
          ]}
        />
      </K.Section>
      <K.Section id="contact" title="お問い合わせ">
        {sent && <K.Notice>{sent}さん、ありがとうございます。ミケが踏まずに読みます（見本のため、送信はされません）</K.Notice>}
        <K.Form onSubmit={submit}>
          <K.Field name="name" label="お名前" error={errors.name} />
          <K.Field name="message" label="内容" multiline error={errors.message} />
          <K.Button type="submit">送信</K.Button>
        </K.Form>
      </K.Section>
    </K.Page>
  )
}
