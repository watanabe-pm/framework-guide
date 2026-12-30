import type { FormEvent } from 'react'
import { useState } from 'react'
import type { Kit } from '../kits/types'
import { CatInCup } from './art'

const posts = [
  {
    id: 'keyboard', title: '原稿の締め切りとキーボードの上の猫', tag: '猫', date: '2026年12月28日', cat: { fur: '#dd9148' },
    lead: '締め切りの日に限って、猫はキーボードの上で香箱を組む。',
    body: ['どかすと怒り、どかさないと「ｆｆｆｆｆｆ」と入力される。今日の原稿の3割は猫が書いた。', 'あきらめてコーヒーをいれに立ったら、椅子も取られた。立ったまま飲む深煎りは、少しだけ大人の味がする。'],
  },
  {
    id: 'nekojita', title: '猫舌のための、冷めてもおいしい豆選び', tag: 'コーヒー', date: '2026年12月21日', cat: { fur: '#f6f1ea' },
    lead: '熱いうちに飲めない人にこそ、試してほしい飲み方がある。',
    body: ['猫舌の人は、コーヒーをいれてから飲むまでに長い旅をする。その間に味は変わっていく。', 'わが家では、冷めるのを待つ間に猫をなでることにした。気づけばコーヒーは冷たく、猫は温かい。'],
  },
  {
    id: 'box', title: '豆が届いた。箱は猫のものになった', tag: '猫', date: '2026年12月14日', cat: { fur: '#4a4543' },
    lead: '中身より箱。これは猫と暮らす者の常識である。',
    body: ['届いた豆を取り出して3秒後、箱にはもう猫が入っていた。', '豆は200グラム、箱の中の猫は5キロ。どちらが本体なのか、送り状を見てもわからない。'],
  },
  {
    id: 'mill', title: '手びきミルの音で起きる猫、起きない人', tag: 'コーヒー', date: '2026年12月7日', cat: { fur: '#f3e3cf', patch: '#c9772f' },
    lead: 'ごりごり。その音を、猫はごはんの合図だと思っている。',
    body: ['朝、ミルを回すと猫が走ってくる。豆だとわかると、裏切られた顔で去っていく。', '毎朝だましてしまって申し訳ないので、先にごはんを出すことにした。コーヒーはいつも二番目である。'],
  },
]
const all = 'すべて'

export function BlogPage({ kit: K }: { kit: Kit }) {
  const [tag, setTag] = useState(all)
  const [openId, setOpenId] = useState('')
  const [comments, setComments] = useState<{ postId: string; text: string }[]>([])
  const [error, setError] = useState('')
  const post = posts.find((p) => p.id === openId)

  const show = (id: string) => {
    setOpenId(id)
    setError('')
    window.scrollTo(0, 0)
  }
  const comment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const text = String(new FormData(e.currentTarget).get('comment') ?? '').trim()
    if (!text) return setError('コメントを入力してください')
    setError('')
    setComments([...comments, { postId: openId, text }])
    e.currentTarget.reset()
  }

  if (post) {
    const mine = comments.filter((c) => c.postId === post.id)
    return (
      <K.Page brand="肉球ドリップ日記">
        <K.Hero title={post.title} text={`${post.date}　${post.tag}`} art={<CatInCup {...post.cat} />} action={<K.Button secondary onClick={() => show('')}>記事の一覧に戻る</K.Button>} />
        <K.Section title={post.lead}>{post.body.map((t) => <K.Text key={t}>{t}</K.Text>)}</K.Section>
        <K.Section title={`コメント ${mine.length}件`}>
          {mine.map((c, i) => <K.Text key={i}>{c.text}</K.Text>)}
          {mine.length > 0 && <K.Notice>猫が読みました（見本のため、保存はされません）</K.Notice>}
          <K.Form onSubmit={comment}>
            <K.Field name="comment" label="コメント" multiline error={error} />
            <K.Button type="submit">書き込む</K.Button>
          </K.Form>
        </K.Section>
      </K.Page>
    )
  }

  return (
    <K.Page brand="肉球ドリップ日記">
      <K.Section title="新しい記事">
        <K.Text muted>猫に起こされ、コーヒーで目を覚ます。そんな毎日の記録です。</K.Text>
        <K.Choice label="記事の種類" options={[all, '猫', 'コーヒー']} value={tag} onChange={setTag} />
        <K.Grid columns={2}>
          {posts.filter((p) => tag === all || p.tag === tag).map((p) => (
            <K.Card
              key={p.id} title={p.title}
              footer={<><K.Text muted>{p.date}</K.Text><K.Button small secondary label={`${p.title}を読む`} onClick={() => show(p.id)}>読む</K.Button></>}
            >
              <K.Row><K.Badge>{p.tag}</K.Badge></K.Row>
              <K.Text>{p.lead}</K.Text>
            </K.Card>
          ))}
        </K.Grid>
      </K.Section>
    </K.Page>
  )
}
