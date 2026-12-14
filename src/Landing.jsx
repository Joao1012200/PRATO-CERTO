import React, { useEffect, useState } from 'react'
import './landing.css'
import {
  ArrowRight, Check, ChefHat, Calculator, WalletCards, Boxes, FileText, Sprout,
  Store, Smartphone, ShieldCheck, Sparkles, CircleHelp, Plus, TrendingUp, HandCoins, Clock3, Bell
} from 'lucide-react'

const money = v => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(v) || 0)
const pct = v => `${(Number.isFinite(v) ? v : 0).toFixed(1).replace('.', ',')}%`

// Caminhos literais: o build portátil troca cada um pela imagem embutida
const IMG = {
  icon: '/images/logo-icone.png',
  word: '/images/logo-texto.png',
  wordWhite: '/images/logo-texto-branco.png',
  hero: '/images/produto-destaque.png',
  brigadeiro: '/images/brigadeiro.png',
  pudim: '/images/pudim.png',
  brownie: '/images/brownie.png',
  ninho: '/images/bolo-ninho.png',
  morango: '/images/bolo-morango.png',
  consultora: '/images/marina-costa.png'
}

function LandingLogo({ tone = 'light' }) {
  return <span className="lp-logo"><img src={IMG.icon} alt="" /><img src={tone === 'dark' ? IMG.wordWhite : IMG.word} alt="Prato Certo" /></span>
}

const SEGMENTS = ['Confeitaria', 'Bolos de pote', 'Doces finos', 'Salgados', 'Marmitas', 'Restaurantes']

const PAINS = [
  ['“Vendo bastante, mas o dinheiro some.”', 'Você vê o custo de cada unidade, com ingrediente, embalagem e a parte das contas da casa.'],
  ['“Coloquei o preço no chute.”', 'O sistema sugere o preço a partir do custo real e da margem que você quer ganhar.'],
  ['“No aplicativo, quase não sobra nada.”', 'Você informa a taxa do aplicativo e vê o preço que mantém o seu lucro em cada canal.']
]

const STEPS = [
  ['Cadastre o que você compra', 'Farinha, leite condensado, potes e etiquetas, com o preço que você pagou.'],
  ['Monte suas receitas', 'Diga quanto cada lote usa e quantas unidades rende. O custo sai na hora.'],
  ['Descubra o preço certo', 'Some as contas do mês, escolha a margem e veja quanto cobrar em cada canal.']
]

const FEATURES = [
  [ChefHat, 'Ficha técnica sem planilha', 'Custo por unidade de cada receita, calculado com os preços reais das suas compras.'],
  [WalletCards, 'Contas da casa no preço', 'Aluguel, luz, gás e pró-labore divididos pela sua produção do mês.'],
  [Calculator, 'Preço por canal de venda', 'Balcão, WhatsApp e aplicativos lado a lado, com o lucro líquido de cada um.'],
  [Boxes, 'Estoque que avisa', 'Saiba o que está acabando e receba a lista de compras pronta.'],
  [FileText, 'Relatório em PDF', 'Estoque e movimentações do período em um arquivo para guardar ou imprimir.'],
  [Sprout, 'Especialista do seu lado', 'Encontros online de gestão e marketing para atrair clientes sem perder margem.']
]

const GROWTH_SYSTEM = ['Fichas técnicas ilimitadas', 'Custos fixos e rateio por unidade', 'Simulador de preço por canal', 'Estoque com lista de compras e relatório em PDF']
const GROWTH_COACHING = ['1 diagnóstico do negócio (60 min)', '1 encontro de marketing (60 min)', 'Plano de conteúdo + 2 campanhas', '2 retornos de 30 min em 30 dias']

const FAQ = [
  ['Preciso entender de finanças para usar?', 'Não. Você informa o que compra e quanto cada receita usa. O Prato Certo faz as contas e explica o resultado em linguagem simples.'],
  ['Serve para quem vende em casa ou é MEI?', 'Sim. O Prato Certo foi pensado para confeitarias, marmitarias e pequenos negócios de alimentação, inclusive quem produz na própria cozinha.'],
  ['Funciona no celular?', 'Funciona. As telas se ajustam ao celular, ao tablet e ao computador.'],
  ['Onde ficam os meus dados?', 'Nesta versão, os dados do negócio ficam salvos no navegador do aparelho que você usa.'],
  ['Como funciona o acompanhamento?', 'No Plano Crescimento você agenda os encontros pelo próprio sistema. São online, por videochamada, com uma especialista em gestão e marketing para pequenos negócios de alimentação.']
]

function PriceCalculator({ defaultCost }) {
  const [cost, setCost] = useState(String(defaultCost.toFixed(2)))
  const [rate, setRate] = useState('0')
  const [margin, setMargin] = useState('25')
  const c = Number(String(cost).replace(',', '.')) || 0
  const r = Number(String(rate).replace(',', '.')) || 0
  const m = Number(String(margin).replace(',', '.')) || 0
  const d = 1 - r / 100 - m / 100
  const valid = c > 0 && r >= 0 && m > 0 && d > 0
  const price = valid ? c / d : 0
  const profit = valid ? price - c - price * r / 100 : 0
  const markup = c * (1 + m / 100)
  const markupMargin = markup > 0 ? (markup - c - markup * r / 100) / markup * 100 : 0
  return <div className="lp-calc">
    <div className="lp-calc-form">
      <label>Quanto custa fazer 1 unidade?<div className="lp-input"><span>R$</span><input type="number" inputMode="decimal" min="0" step=".01" value={cost} onChange={e => setCost(e.target.value)} /></div></label>
      <label>Taxa do canal de venda<div className="lp-input suffix"><input type="number" inputMode="decimal" min="0" max="99" step=".5" value={rate} onChange={e => setRate(e.target.value)} /><span>%</span></div><small>Use 0 para venda direta, ou a taxa do contrato do aplicativo.</small></label>
      <label>Margem de lucro que você quer<div className="lp-input suffix"><input type="number" inputMode="decimal" min="1" max="90" step="1" value={margin} onChange={e => setMargin(e.target.value)} /><span>%</span></div></label>
    </div>
    <div className="lp-calc-result" aria-live="polite">
      {valid ? <>
        <span>Preço certo por unidade</span>
        <strong>{money(price)}</strong>
        <p>Você fica com <b>{money(profit)}</b> de lucro em cada venda.</p>
        <div className="lp-calc-compare"><Sparkles size={18} /><p>Somando {m}% em cima do custo, você cobraria {money(markup)}, e a margem real seria só <b>{pct(markupMargin)}</b>.</p></div>
      </> : <p className="lp-calc-error">Informe um custo maior que zero. A taxa somada à margem precisa ficar abaixo de 100%.</p>}
    </div>
  </div>
}

export default function Landing({ onChoosePlan, onLogin, example }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const choose = () => onChoosePlan('crescimento')
  const perDay = 159.99 / 30

  return <div className="lp">
    <header className={`lp-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="lp-wrap lp-nav-row">
        <button className="lp-logo-btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Prato Certo, voltar ao topo"><LandingLogo /></button>
        <nav aria-label="Seções da página">
          <button onClick={() => go('como-funciona')}>Como funciona</button>
          <button onClick={() => go('recursos')}>Recursos</button>
          <button onClick={() => go('calculadora')}>Calculadora</button>
          <button onClick={() => go('planos')}>Planos</button>
          <button onClick={() => go('duvidas')}>Dúvidas</button>
        </nav>
        <div className="lp-nav-actions">
          <button className="lp-btn ghost" onClick={onLogin}>Entrar</button>
          <button className="lp-btn primary small" onClick={() => go('planos')}>Ver planos</button>
        </div>
      </div>
    </header>

    <main>
      {/* HERO */}
      <section className="lp-hero">
        <div className="lp-wrap lp-hero-grid">
          <div className="lp-hero-copy">
            <span className="lp-kicker">PARA MICROEMPREENDEDORES DA ALIMENTAÇÃO</span>
            <h1>Você cozinha bem.<br />Agora, <em>lucre bem.</em></h1>
            <p className="lp-lead">O Prato Certo calcula o custo real de cada receita, coloca as contas da casa no preço e mostra quanto cobrar no balcão, no WhatsApp e nos aplicativos. Tudo sem planilha.</p>
            <div className="lp-hero-ctas">
              <button className="lp-btn primary" onClick={choose}>Começar com o Plano Crescimento <ArrowRight size={20} /></button>
              <button className="lp-btn outline" onClick={() => go('calculadora')}>Testar a calculadora</button>
            </div>
            <ul className="lp-hero-proof">
              <li><Check size={16} />Feito para quem produz em pequena escala</li>
              <li><Check size={16} />Funciona no celular e no computador</li>
            </ul>
          </div>
          <div className="lp-hero-visual">
            <div className="lp-hero-photo"><img src={IMG.hero} alt="Bolo de pote de chocolate com raspas de chocolate" /></div>
            <div className="lp-float lp-float-cost">
              <span className="lp-float-label">FICHA TÉCNICA</span>
              <b>{example.name}</b>
              <div className="lp-float-rows">
                <p><span>Ingredientes</span><b>{money(example.ingredients)}</b></p>
                <p><span>Embalagem</span><b>{money(example.packaging)}</b></p>
                <p><span>Contas da casa</span><b>{money(example.share)}</b></p>
              </div>
              <div className="lp-float-bar" style={{ gridTemplateColumns: `${example.ingredients}fr ${example.packaging}fr ${example.share}fr` }}><i /><i /><i /></div>
              <p className="lp-float-total"><span>Custo por unidade</span><strong>{money(example.cost)}</strong></p>
            </div>
            <div className="lp-float lp-float-price">
              <TrendingUp size={20} />
              <div><span>Preço sugerido</span><strong>{money(example.price)}</strong><small>margem de 25% na venda direta</small></div>
            </div>
          </div>
        </div>
        <div className="lp-wrap lp-segments" aria-label="Para quem é">
          <span>Para quem vende</span>
          {SEGMENTS.map(s => <b key={s}>{s}</b>)}
        </div>
      </section>

      {/* DORES */}
      <section className="lp-section lp-pains">
        <div className="lp-wrap">
          <div className="lp-head center">
            <span className="lp-kicker dark">PARECE FAMILIAR?</span>
            <h2>Trabalhar muito e ganhar pouco <em>não é falta de esforço.</em></h2>
            <p>Na maioria das vezes é preço calculado sem contar tudo. O Prato Certo coloca cada centavo no lugar.</p>
          </div>
          <div className="lp-pain-grid">
            {PAINS.map(([q, a]) => <article key={q} className="lp-pain"><h3>{q}</h3><p><Check size={18} />{a}</p></article>)}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="lp-section lp-how" id="como-funciona">
        <div className="lp-wrap lp-how-grid">
          <div className="lp-head">
            <span className="lp-kicker">COMO FUNCIONA</span>
            <h2>Três passos até o <em>preço certo.</em></h2>
            <p>Leva uma tarde para organizar e serve para todas as vendas depois.</p>
            <button className="lp-btn light" onClick={choose}>Quero organizar meu negócio <ArrowRight size={20} /></button>
          </div>
          <ol className="lp-steps">
            {STEPS.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
          </ol>
        </div>
      </section>

      {/* RECURSOS */}
      <section className="lp-section" id="recursos">
        <div className="lp-wrap">
          <div className="lp-head center">
            <span className="lp-kicker dark">TUDO EM UM SÓ LUGAR</span>
            <h2>As ferramentas de uma empresa grande, <em>do tamanho da sua cozinha.</em></h2>
          </div>
          <div className="lp-feature-grid">
            {FEATURES.map(([Icon, t, d]) => <article key={t} className="lp-feature"><span><Icon size={22} /></span><h3>{t}</h3><p>{d}</p></article>)}
          </div>
          <div className="lp-gallery" aria-hidden="true">
            {[IMG.brigadeiro, IMG.ninho, IMG.brownie, IMG.morango, IMG.pudim].map(src => <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* CALCULADORA */}
      <section className="lp-section lp-calc-section" id="calculadora">
        <div className="lp-wrap">
          <div className="lp-head center">
            <span className="lp-kicker dark">FAÇA A CONTA AGORA</span>
            <h2>Quanto você deveria <em>cobrar?</em></h2>
            <p>Uma amostra do simulador que vem no sistema. Mude os números e veja o preço mudar.</p>
          </div>
          <PriceCalculator defaultCost={example.cost} />
          <p className="lp-calc-note">Conta usada: preço = custo ÷ (1 − taxa − margem). No sistema, o custo vem pronto da sua ficha técnica.</p>
        </div>
      </section>

      {/* PLANOS */}
      <section className="lp-section lp-plans" id="planos">
        <div className="lp-wrap">
          <div className="lp-head center">
            <span className="lp-kicker dark">NOSSOS PLANOS</span>
            <h2>Escolha como <em>crescer.</em></h2>
            <p>Sistema completo e acompanhamento de uma especialista, por um valor mensal que cabe no caixa de um pequeno negócio.</p>
          </div>
          <div className="lp-plan-grid">
            <article className="lp-plan featured" aria-labelledby="lp-plano-crescimento">
              <div className="lp-plan-top">
                <h3 id="lp-plano-crescimento">Plano Crescimento</h3>
                <span className="lp-plan-tag">Mais completo</span>
              </div>
              <p className="lp-plan-desc">Para quem quer acertar os preços e atrair mais clientes com acompanhamento.</p>
              <div className="lp-plan-price"><strong>R$ 159,99</strong><span>/mês</span></div>
              <p className="lp-plan-day"><Clock3 size={16} />Menos de {money(Math.ceil(perDay * 10) / 10)} por dia</p>
              <button className="lp-btn white" onClick={choose}>Escolher este plano <ArrowRight size={20} /></button>
              <div className="lp-plan-lists">
                <div><b>Sistema completo</b><ul>{GROWTH_SYSTEM.map(x => <li key={x}><Check size={17} />{x}</li>)}</ul></div>
                <div><b>Acompanhamento</b><ul>{GROWTH_COACHING.map(x => <li key={x}><Check size={17} />{x}</li>)}</ul></div>
              </div>
            </article>
            <article className="lp-plan upcoming" aria-labelledby="lp-plano-novo">
              <div className="lp-plan-top">
                <h3 id="lp-plano-novo">Novo plano</h3>
                <span className="lp-plan-tag soon">Em desenvolvimento</span>
              </div>
              <p className="lp-plan-desc">Novos recursos para acompanhar o crescimento do seu negócio.</p>
              <div className="lp-plan-price muted"><strong>R$ —</strong></div>
              <button className="lp-btn disabled" disabled><Bell size={18} />Em breve</button>
            </article>
          </div>
          <div className="lp-plan-assure">
            <span><ShieldCheck size={18} />Seus dados ficam no seu navegador</span>
            <span><Smartphone size={18} />Use no celular ou no computador</span>
            <span><Store size={18} />Para venda direta e aplicativos</span>
          </div>
        </div>
      </section>

      {/* ESPECIALISTA */}
      <section className="lp-section lp-expert">
        <div className="lp-wrap lp-expert-card">
          <img src={IMG.consultora} alt="Especialista Prato Certo" loading="lazy" />
          <div>
            <span className="lp-kicker">ACOMPANHAMENTO INCLUÍDO</span>
            <h2>Números certos e <em>clientes novos.</em></h2>
            <p>No Plano Crescimento, uma especialista em gestão e marketing para pequenos negócios de alimentação analisa seus custos e monta com você um plano de divulgação que não tira o seu lucro.</p>
            <ul>
              <li><HandCoins size={18} />Oferta de entrada que preserva a margem</li>
              <li><Smartphone size={18} />Catálogo e divulgação no WhatsApp e no Instagram</li>
              <li><TrendingUp size={18} />Metas simples para os próximos 30 dias</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="lp-section" id="duvidas">
        <div className="lp-wrap lp-faq-grid">
          <div className="lp-head">
            <span className="lp-kicker dark">DÚVIDAS</span>
            <h2>Perguntas <em>frequentes.</em></h2>
            <p>Não achou a sua? Fale com a gente depois de criar a conta.</p>
          </div>
          <div className="lp-faq">
            {FAQ.map(([q, a], i) => <div key={q} className={`lp-faq-item${openFaq === i ? ' open' : ''}`}>
              <button aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span><CircleHelp size={18} />{q}</span><Plus size={20} /></button>
              <div id={`faq-${i}`} role="region" hidden={openFaq !== i}><p>{a}</p></div>
            </div>)}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="lp-final">
        <div className="lp-wrap lp-final-card">
          <svg className="lp-plate" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="178" /><circle cx="200" cy="200" r="122" /><circle cx="200" cy="200" r="66" /></svg>
          <span className="lp-kicker">CUSTO CLARO, PREÇO CERTO</span>
          <h2>Seu próximo pedido pode ser o <em>mais lucrativo.</em></h2>
          <p>Crie sua conta e descubra hoje quanto cada receita realmente te dá.</p>
          <div className="lp-hero-ctas center">
            <button className="lp-btn white" onClick={choose}>Começar agora <ArrowRight size={20} /></button>
            <button className="lp-btn outline-light" onClick={onLogin}>Já tenho conta</button>
          </div>
        </div>
      </section>
    </main>

    <footer className="lp-footer">
      <div className="lp-wrap lp-footer-row">
        <LandingLogo />
        <p>Custos, fichas técnicas e preços claros para pequenos negócios de alimentação.</p>
        <small>© {new Date().getFullYear()} Prato Certo</small>
      </div>
    </footer>
  </div>
}
