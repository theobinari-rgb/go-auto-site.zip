import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

// --- Visuais (verde + branco, tipografia arredondada) ---
// Tailwind já disponível. Paleta sugerida:
// Verde primário: #22C55E (emerald-500)
// Verde claro (traço/acento): #86EFAC (emerald-200)
// Cinza texto: #0F172A (slate-900)

function Shell({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b sticky top-0 z-50 bg-white/80 backdrop-blur">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-emerald-500 text-white grid place-items-center font-black">GA</div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-wide">GO AUTO</div>
              <div className="text-xs text-slate-500">Crédito automotivo fácil e seguro</div>
            </div>
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <Link to="/" className="hover:text-emerald-600">Início</Link>
            <Link to="/financiamento" className="hover:text-emerald-600">Fazer financiamento</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t mt-16">
        <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} GO AUTO — Correspondente bancário</span>
          <span>CNPJ: em abertura • Atendimento: Seg–Sex, 9h–18h</span>
        </div>
      </footer>
    </div>
  );
}

function HeroCurve() {
  return (
    <div className="absolute inset-0 -z-10">
      <svg className="w-full h-full" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden>
        <path d="M0,80 C360,140 1080,0 1440,60" fill="none" stroke="#86EFAC" strokeWidth="2" />
        <path d="M0,280 C360,340 1080,200 1440,260" fill="none" stroke="#A7F3D0" strokeWidth="2" />
      </svg>
    </div>
  );
}

// --- Página 1: Contexto + CTA ---
function Home() {
  return (
    <Shell>
      <section className="relative overflow-hidden">
        <HeroCurve />
        <div className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-emerald-600">Financiar seu carro nunca foi tão simples</h1>
            <p className="mt-4 text-slate-600 text-lg">
              Somos uma fintech de crédito automotivo que descomplica o financiamento. Com análise inteligente, parceiros bancários e documentação 100% digital, transformamos burocracia em aprovação rápida e transparente.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              {[
                "Simulação gratuita",
                "Aprovação ágil",
                "Atendimento humano",
              ].map((t, i) => (
                <li key={i} className="rounded-xl border px-4 py-2 text-center">{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <Link to="/financiamento" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 bg-emerald-500 text-white font-semibold hover:bg-emerald-600">
                Fazer financiamento
              </Link>
              <Link to="/financiamento" className="inline-flex items-center justify-center rounded-2xl px-6 py-3 border font-medium hover:bg-emerald-50">
                Saiba mais
              </Link>
            </div>
            <p className="mt-3 text-xs text-slate-500">*Troque o número do WhatsApp por DDI+DDD+número. Ajuste CNPJ/horários no rodapé.</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl border bg-white shadow-sm grid place-items-center">
              <div className="text-center px-6">
                <div className="text-3xl font-black text-emerald-500">GO AUTO</div>
                <p className="text-slate-500 mt-2">Crédito automotivo fácil e seguro</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">Siga a identidade: branco + traços verde claro com tipografia arredondada.</p>
          </div>
        </div>
      </section>

      <section className="border-y bg-emerald-50/30">
        <div className="max-w-5xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-6">
          {[
            {t:"Transparente", d:"Taxas e condições explicadas sem letra miúda."},
            {t:"Digital", d:"Envio de documentos e assinatura eletrônica."},
            {t:"Parceiros", d:"Integração com bancos e financeiras líderes."},
          ].map((i,idx)=> (
            <div key={idx} className="rounded-2xl border p-6 bg-white">
              <h3 className="font-semibold text-emerald-700">{i.t}</h3>
              <p className="text-sm text-slate-600 mt-1">{i.d}</p>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}

// --- Página 2: Formulário ---
function Financiamento() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle");

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const obj = Object.fromEntries(data.entries());

    // Salva localmente (painel /admin)
    const key = "goauto_submissions";
    const prev = JSON.parse(localStorage.getItem(key) || "[]");
    const record = { id: Date.now(), createdAt: new Date().toISOString(), ...obj };
    localStorage.setItem(key, JSON.stringify([record, ...prev]));

    // Envio online temporariamente desativado (aguardando endpoint do Formspree/Getform).
    setStatus("ok");
    form.reset();
    // Quando tiver o endpoint, habilite o bloco abaixo:
    // const FORMSPREE_ENDPOINT = "https://formspree.io/f/SEU_ENDPOINT";
    // await fetch(FORMSPREE_ENDPOINT, { method: "POST", headers: { "Accept": "application/json" }, body: data });
  }

  const Row = ({ children }) => (
    <div className="grid sm:grid-cols-2 gap-3">{children}</div>
  );
  const Label = ({ children }) => (
    <label className="text-sm font-medium text-slate-700">{children}</label>
  );
  const Input = (props) => (
    <input {...props} className="rounded-2xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
  );
  const Select = (props) => (
    <select {...props} className="rounded-2xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
  );
  const Section = ({ title, children }) => (
    <div className="border rounded-3xl p-5 bg-white">
      <h3 className="font-semibold text-emerald-700 mb-3">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </div>
  );

  return (
    <Shell>
      <section className="relative overflow-hidden">
        <HeroCurve />
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl md:text-4xl font-black text-emerald-600">Solicitação de financiamento</h1>
            <Link to="/" className="text-sm underline hover:text-emerald-600">Voltar ao início</Link>
          </div>

          <form onSubmit={onSubmit} className="grid gap-6">
            {/* DADOS PESSOAIS */}
            <Section title="Dados pessoais">
              <Row>
                <div>
                  <Label>Nome completo</Label>
                  <Input name="nome" required />
                </div>
                <div>
                  <Label>CPF</Label>
                  <Input name="cpf" required />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>RG</Label>
                  <Input name="rg" />
                </div>
                <div>
                  <Label>Data de expedição do RG</Label>
                  <Input name="rg_expedicao" type="date" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Data de nascimento</Label>
                  <Input name="nascimento" type="date" required />
                </div>
                <div>
                  <Label>Estado civil</Label>
                  <Select name="estado_civil" defaultValue="solteiro">
                    <option value="solteiro">Solteiro(a)</option>
                    <option value="casado">Casado(a)</option>
                    <option value="separado">Separado(a)</option>
                    <option value="divorciado">Divorciado(a)</option>
                    <option value="viuvo">Viúvo(a)</option>
                  </Select>
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Naturalidade (cidade onde nasceu)</Label>
                  <Input name="naturalidade" />
                </div>
                <div>
                  <Label>Habilitado</Label>
                  <Select name="habilitado" defaultValue="sim">
                    <option value="sim">Sim</option>
                    <option value="nao">Não</option>
                  </Select>
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Nome da mãe</Label>
                  <Input name="mae" />
                </div>
                <div>
                  <Label>Nome do pai</Label>
                  <Input name="pai" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>E-mail</Label>
                  <Input name="email" type="email" required />
                </div>
                <div>
                  <Label>Telefone (WhatsApp)</Label>
                  <Input name="whatsapp" placeholder="DDD + número" required />
                </div>
              </Row>
            </Section>

            {/* DADOS RESIDENCIAIS */}
            <Section title="Dados residenciais">
              <Row>
                <div>
                  <Label>Rua</Label>
                  <Input name="rua" />
                </div>
                <div>
                  <Label>Nº</Label>
                  <Input name="numero" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Complemento</Label>
                  <Input name="complemento" />
                </div>
                <div>
                  <Label>Bairro</Label>
                  <Input name="bairro" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Cidade</Label>
                  <Input name="cidade" />
                </div>
                <div>
                  <Label>CEP</Label>
                  <Input name="cep" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Estado</Label>
                  <Input name="estado" />
                </div>
                <div>
                  <Label>Tempo de residência</Label>
                  <Input name="tempo_residencia" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Telefone fixo</Label>
                  <Input name="tel_fixo" />
                </div>
                <div>
                  <Label>Celular</Label>
                  <Input name="celular" />
                </div>
              </Row>
            </Section>

            {/* DADOS PROFISSIONAIS */}
            <Section title="Dados profissionais">
              <Row>
                <div>
                  <Label>Cargo</Label>
                  <Input name="cargo" />
                </div>
                <div>
                  <Label>Renda</Label>
                  <Input name="renda" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Empresa</Label>
                  <Input name="empresa" />
                </div>
                <div>
                  <Label>Tempo de empresa</Label>
                  <Input name="tempo_empresa" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Endereço da empresa</Label>
                  <Input name="endereco_empresa" />
                </div>
                <div>
                  <Label>CEP da empresa</Label>
                  <Input name="cep_empresa" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Telefone da empresa</Label>
                  <Input name="tel_empresa" />
                </div>
              </Row>
            </Section>

            {/* DADOS BANCÁRIOS */}
            <Section title="Dados bancários">
              <Row>
                <div>
                  <Label>Banco</Label>
                  <Input name="banco" />
                </div>
                <div>
                  <Label>Agência</Label>
                  <Input name="agencia" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Conta</Label>
                  <Input name="conta" />
                </div>
                <div>
                  <Label>Tipo de conta</Label>
                  <Input name="tipo_conta" />
                </div>
              </Row>
              <Row>
                <div>
                  <Label>Tempo de conta</Label>
                  <Input name="tempo_conta" />
                </div>
              </Row>
            </Section>

            {/* REFERÊNCIA PESSOAL */}
            <Section title="Referência pessoal">
              <Row>
                <div>
                  <Label>Nome</Label>
                  <Input name="ref_nome" />
                </div>
                <div>
                  <Label>Número de telefone</Label>
                  <Input name="ref_telefone" />
                </div>
              </Row>
            </Section>

            <div className="flex items-center gap-4">
              <button type="submit" className="rounded-2xl px-6 py-3 bg-emerald-500 text-white font-semibold hover:bg-emerald-600">
                Enviar solicitação
              </button>
              {status === "sending" && <span className="text-sm text-slate-500">Enviando…</span>}
              {status === "ok" && <span className="text-sm text-emerald-600">Recebemos sua solicitação! Entraremos em contato.</span>}
              {status === "fail" && <span className="text-sm text-rose-600">Falha no envio online. Os dados foram salvos localmente.</span>}
            </div>
            <p className="text-xs text-slate-500">Ao enviar, você concorda com nossa Política de Privacidade e autoriza contato por WhatsApp/e‑mail.</p>
          </form>
        </div>
      </section>
    </Shell>
  );
}

// --- Admin simples (localStorage) ---
function Admin() {
  const [pwd, setPwd] = useState("");
  const [ok, setOk] = useState(false);
  const [items, setItems] = useState([]);
  function load() {
    const key = "goauto_submissions";
    setItems(JSON.parse(localStorage.getItem(key) || "[]"));
  }
  if (!ok) {
    return (
      <Shell>
        <div className="max-w-3xl mx-auto px-4 py-16">
          <h1 className="text-2xl font-bold mb-4">Admin</h1>
          <p className="text-sm text-slate-600 mb-3">Digite a senha para ver submissões salvas neste navegador.</p>
          <div className="flex gap-3">
            <input className="border rounded-2xl px-3 py-2" placeholder="senha" value={pwd} onChange={e=>setPwd(e.target.value)} />
            <button className="rounded-2xl px-4 py-2 bg-emerald-500 text-white" onClick={()=>{ if(pwd==='goauto'){ setOk(true); load(); } }}>Entrar</button>
          </div>
          <p className="text-xs text-slate-500 mt-2">*Altere a senha no código.</p>
        </div>
      </Shell>
    );
  }
  return (
    <Shell>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Submissões locais</h1>
          <button className="rounded-2xl px-4 py-2 border" onClick={load}>Atualizar</button>
        </div>
        <div className="overflow-auto border rounded-2xl">
          <table className="min-w-full text-sm">
            <thead className="bg-emerald-50">
              <tr>
                {['Data','Nome','CPF','WhatsApp','Cidade','Renda'].map(h=> <th key={h} className="text-left px-3 py-2">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {items.map(it=> (
                <tr key={it.id} className="border-t">
                  <td className="px-3 py-2">{new Date(it.createdAt).toLocaleString()}</td>
                  <td className="px-3 py-2">{it.nome||''}</td>
                  <td className="px-3 py-2">{it.cpf||''}</td>
                  <td className="px-3 py-2">{it.whatsapp||''}</td>
                  <td className="px-3 py-2">{it.cidade||''}</td>
                  <td className="px-3 py-2">{it.renda||''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Shell>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/financiamento" element={<Financiamento/>} />
        <Route path="/admin" element={<Admin/>} />
      </Routes>
    </BrowserRouter>
  );
}
