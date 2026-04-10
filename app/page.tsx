import Image from 'next/image';

const metrics = [
  {
    value: 'Apps, web e automação',
    label: 'Entrega orientada a produto e operação, não apenas código.',
  },
  {
    value: 'Stack moderna',
    label: 'React, Next.js, mobile, APIs, Docker e integrações com IA.',
  },
  {
    value: 'Parceria técnica',
    label: 'Planejamento, execução e evolução contínua para o negócio crescer.',
  },
];

const services = [
  {
    title: 'Aplicativos que viram operação',
    description:
      'Projetos mobile com foco em usabilidade, deploy e manutenção contínua para equipes que precisam operar no campo ou vender melhor.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3'
        />
      </svg>
    ),
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
  {
    title: 'Sistemas web com visão de negócio',
    description:
      'Dashboards, painéis internos e portais que substituem planilhas, centralizam dados e deixam decisões mais rápidas.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25A2.25 2.25 0 0 1 5.25 3h13.5A2.25 2.25 0 0 1 21 5.25Z'
        />
      </svg>
    ),
    tags: ['React', 'Next.js', 'Vue.js', 'Angular'],
  },
  {
    title: 'Back-end pensado para escalar',
    description:
      'APIs e integrações seguras para conectar sistemas, automatizar fluxos e sustentar crescimento sem gargalos operacionais.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z'
        />
      </svg>
    ),
    tags: ['Node.js', 'Django', 'Laravel'],
  },
  {
    title: 'Automação com impacto real',
    description:
      'Integrações com N8N, CRM, WhatsApp e fluxos inteligentes para reduzir tarefas manuais e acelerar o time.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z'
        />
      </svg>
    ),
    tags: ['N8N', 'WhatsApp', 'CRM'],
  },
  {
    title: 'Infraestrutura para crescer com segurança',
    description:
      'Ambientes organizados com Docker, Portainer e VPS para deploy previsível, monitoramento e continuidade.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 .75-7.425A4.502 4.502 0 0 0 14.25 9 4.5 4.5 0 0 0 6.19 11.357A4.49 4.49 0 0 0 2.25 15Z'
        />
      </svg>
    ),
    tags: ['Docker', 'Portainer', 'VPS'],
  },
  {
    title: 'Qualidade que protege conversão',
    description:
      'Testes, performance e SEO para garantir estabilidade técnica e experiência fluida em produtos e landing pages.',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='size-6'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z'
        />
      </svg>
    ),
    tags: ['Cypress', 'Jest', 'SEO', 'Web Vitals'],
  },
];

const technologies = [
  'React',
  'Next.js',
  'React Native',
  'Flutter',
  'Node.js',
  'Django',
  'Laravel',
  'Docker',
  'N8N',
  'PostgreSQL',
  'TypeScript',
  'Cypress',
];

const differentiators = [
  {
    title: 'Condução técnica próxima',
    description:
      'A foto entra como assinatura visual porque a proposta aqui é pessoal: você fala direto com quem projeta e entrega a solução.',
  },
  {
    title: 'Experiência em operações reais',
    description:
      'Projetos de logística, gestão interna e automação deram repertório para lidar com processos críticos e metas concretas.',
  },
  {
    title: 'Entrega orientada a clareza',
    description:
      'Menos discurso genérico de software house e mais foco em arquitetura, prioridade, prazo e resultado mensurável.',
  },
  {
    title: 'Evolução contínua',
    description:
      'O produto nasce com estrutura para crescer: manutenção, refino de UX, integrações e novas funcionalidades sem retrabalho.',
  },
];

const projects = [
  {
    name: 'Preço do Gás',
    category: 'Aplicativo de logística e vendas',
    description:
      'Fluxo mobile para operação em campo, acompanhamento comercial e escala de atendimento.',
    outcome:
      'Mais velocidade na rotina operacional e melhor visibilidade do processo.',
  },
  {
    name: 'Branco & Oliveira',
    category: 'Dashboard de gestão interna',
    description:
      'Painel para centralizar indicadores, rotinas internas e acompanhamento de produtividade.',
    outcome:
      'Menos controle pulverizado e mais decisão baseada em dados confiáveis.',
  },
];

export default function Home() {
  return (
    <div className='flex min-h-screen flex-col overflow-x-hidden bg-transparent text-white'>
      <section className='relative isolate w-full overflow-hidden'>
        <div className='absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(34,117,255,0.2),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(0,225,255,0.16),transparent_25%),linear-gradient(180deg,#09111f_0%,#060c16_52%,#04070e_100%)]' />
        <div className='absolute inset-x-0 bottom-0 -z-10 h-64 bg-[linear-gradient(180deg,transparent_0%,rgba(4,7,14,0.95)_100%)]' />
        <div className='absolute left-0 top-24 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl' />
        <div className='absolute right-0 top-12 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl' />

        <div className='mx-auto flex max-w-7xl flex-col px-6 pb-20 pt-6 md:px-10 lg:px-12'>
          <header className='mb-16 flex flex-wrap items-center justify-between gap-6 rounded-full border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl'>
            <a href='#inicio' className='flex flex-col leading-none'>
              <span className='text-xl font-semibold tracking-[0.24em] text-white'>
                FONTES <span className='text-cyan-400'>DEV</span>
              </span>
              <span className='mt-1 text-xs uppercase tracking-[0.34em] text-slate-400'>
                Soluções digitais
              </span>
            </a>
            <nav className='flex flex-wrap items-center gap-5 text-sm font-medium text-slate-300'>
              <a
                href='#servicos'
                className='transition-colors hover:text-cyan-300'
              >
                Serviços
              </a>
              <a
                href='#diferenciais'
                className='transition-colors hover:text-cyan-300'
              >
                Diferenciais
              </a>
              <a
                href='#projetos'
                className='transition-colors hover:text-cyan-300'
              >
                Cases
              </a>
              <a
                href='#contato'
                className='transition-colors hover:text-cyan-300'
              >
                Contato
              </a>
            </nav>
          </header>

          <div id='inicio' className='flex flex-col items-center gap-14'>
            <div className='max-w-5xl'>
              <span className='inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200'>
                Liderança técnica com rosto e assinatura
              </span>
              <h1 className='mt-6 max-w-xl text-5xl font-semibold leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl'>
                Software para operar melhor, vender mais e crescer com clareza.
              </h1>
              <p className='mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl'>
                A Fontes Dev transforma demanda de negócio em produto digital.
                Sistemas web, aplicativos, APIs e automações com uma direção
                mais humana, direta e orientada a resultado.
              </p>

              <div className='mt-8 flex flex-col gap-4 sm:flex-row'>
                <a
                  href='https://www.linkedin.com/in/s%C3%A1vio-pal%C3%A1cio-fontes-3924aa16b/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#189dff_0%,#6b61ff_52%,#b64dff_100%)] px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_50px_rgba(44,118,255,0.28)] transition-transform hover:-translate-y-0.5'
                >
                  Solicitar orçamento gratuito
                </a>
                <a
                  href='#servicos'
                  className='inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-7 py-4 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:bg-white/10'
                >
                  Ver especialidades
                </a>
              </div>

              <div className='mt-10 grid gap-4 md:grid-cols-3'>
                {metrics.map((metric) => (
                  <div
                    key={metric.value}
                    className='rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-md'
                  >
                    <p className='text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300'>
                      {metric.value}
                    </p>
                    <p className='mt-3 text-sm leading-6 text-slate-300'>
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='w-full border-y border-white/8 bg-[rgba(4,9,17,0.76)] backdrop-blur-xl'>
        <div className='mx-auto max-w-7xl px-6 py-8 md:px-10 lg:px-12'>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
            <p className='text-sm font-semibold uppercase tracking-[0.32em] text-slate-400'>
              Tecnologias que sustentam operações digitais
            </p>
            <div className='flex flex-wrap gap-3'>
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className='rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200'
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id='servicos' className='w-full'>
        <div className='mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12'>
          <div className='mb-14 max-w-3xl'>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300'>
              Nossos serviços
            </p>
            <h2 className='mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
              Estrutura completa para tirar um produto do papel e sustentar
              crescimento.
            </h2>
            <p className='mt-5 text-lg leading-8 text-slate-300'>
              A proposta visual agora conversa com um cliente mais maduro: menos
              promessas amplas, mais clareza sobre onde a Fontes Dev entra e
              como isso melhora a operação da empresa.
            </p>
          </div>

          <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
            {services.map((service) => (
              <article
                key={service.title}
                className='group rounded-[1.8rem] border border-white/10 bg-[linear-gradient(180deg,rgba(11,23,39,0.92),rgba(6,13,24,0.94))] p-7 shadow-[0_10px_60px_rgba(2,8,24,0.45)] transition-transform hover:-translate-y-1 hover:border-cyan-400/30'
              >
                <div className='mb-6 inline-flex rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-3 text-cyan-300'>
                  {service.icon}
                </div>
                <h3 className='max-w-xs text-2xl font-semibold leading-tight text-white'>
                  {service.title}
                </h3>
                <p className='mt-4 text-sm leading-7 text-slate-300'>
                  {service.description}
                </p>
                <div className='mt-6 flex flex-wrap gap-2'>
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className='rounded-full border border-white/8 bg-white/6 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-slate-200'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id='diferenciais' className='w-full'>
        <div className='mx-auto grid max-w-7xl gap-10 px-6 py-8 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-10'>
          <div className='relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(9,20,33,0.95),rgba(7,11,20,0.96))] p-5'>
            <div className='absolute inset-x-10 top-0 h-28 rounded-full bg-cyan-500/20 blur-3xl' />
            <div className='relative overflow-hidden rounded-[1.5rem] border border-white/10'>
              <Image
                src='/profile.webp'
                alt='Sávio Palácio Fontes em retrato profissional'
                width={960}
                height={960}
                className='h-[420px] w-full object-cover object-[52%_24%]'
              />
            </div>
            <div className='relative mt-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-5'>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300'>
                Direção da marca
              </p>
              <p className='mt-3 text-base leading-7 text-slate-300'>
                A foto deixa de ser um avatar pequeno e vira o centro da
                identidade da página: uma software house boutique, liderada por
                quem realmente executa a estratégia técnica.
              </p>
            </div>
          </div>

          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300'>
              Por que escolher a Fontes Dev
            </p>
            <h2 className='mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
              Uma presença mais pessoal, premium e confiável para vender serviço
              técnico de alto valor.
            </h2>
            <p className='mt-5 max-w-2xl text-lg leading-8 text-slate-300'>
              Os textos também foram reposicionados: agora a narrativa fala de
              parceria técnica, visão de produto e impacto operacional, que é o
              que a referência visual da imagem pede.
            </p>

            <div className='mt-10 grid gap-5 md:grid-cols-2'>
              {differentiators.map((item, index) => (
                <article
                  key={item.title}
                  className='rounded-[1.7rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md'
                >
                  <span className='text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300'>
                    0{index + 1}
                  </span>
                  <h3 className='mt-4 text-xl font-semibold text-white'>
                    {item.title}
                  </h3>
                  <p className='mt-3 text-sm leading-7 text-slate-300'>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id='projetos' className='w-full'>
        <div className='mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12'>
          <div className='mb-14 max-w-3xl'>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300'>
              Cases de sucesso
            </p>
            <h2 className='mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
              Experiência em projetos que exigem confiabilidade, leitura de
              processo e boa execução técnica.
            </h2>
          </div>

          <div className='grid gap-6 xl:grid-cols-2'>
            {projects.map((project, index) => (
              <article
                key={project.name}
                className='overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,21,38,0.95),rgba(5,10,18,0.95))]'
              >
                <div className='grid gap-0 lg:grid-cols-[0.9fr_1.1fr]'>
                  <div className='relative min-h-[280px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r'>
                    <div className='absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(63,157,255,0.28),transparent_30%),linear-gradient(135deg,#0d1f38_0%,#091120_100%)]' />
                    <div className='absolute left-8 top-8 h-48 w-24 rounded-[1.7rem] border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] shadow-[0_20px_60px_rgba(2,6,23,0.6)]' />
                    <div className='absolute left-20 top-14 h-40 w-52 rounded-[1.5rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] shadow-[0_20px_60px_rgba(2,6,23,0.7)]' />
                    <div className='absolute bottom-6 left-8 right-8'>
                      <span className='inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200'>
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className='p-8'>
                    <p className='text-sm font-semibold uppercase tracking-[0.26em] text-slate-400'>
                      Case 0{index + 1}
                    </p>
                    <h3 className='mt-3 text-3xl font-semibold text-white'>
                      {project.name}
                    </h3>
                    <p className='mt-5 text-sm leading-7 text-slate-300'>
                      {project.description}
                    </p>
                    <div className='mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-5'>
                      <p className='text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300'>
                        Resultado percebido
                      </p>
                      <p className='mt-3 text-sm leading-7 text-slate-200'>
                        {project.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id='contato' className='w-full pb-10'>
        <div className='mx-auto max-w-7xl px-6 md:px-10 lg:px-12'>
          <div className='overflow-hidden rounded-[2.2rem] border border-white/10 bg-[linear-gradient(90deg,#1392ff_0%,#4385ff_40%,#8257ff_72%,#c24fff_100%)] p-[1px] shadow-[0_20px_90px_rgba(32,90,255,0.26)]'>
            <div className='rounded-[2.15rem] bg-[linear-gradient(180deg,rgba(6,11,21,0.72),rgba(5,9,18,0.92))] px-6 py-14 text-center md:px-10'>
              <p className='text-sm font-semibold uppercase tracking-[0.32em] text-cyan-200'>
                Próximo passo
              </p>
              <h2 className='mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
                Pronto para levar sua empresa para um nível mais organizado,
                automatizado e escalável?
              </h2>
              <p className='mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-200/90'>
                Vamos conversar sobre a estrutura certa para seu produto,
                processo interno ou nova frente digital. Resposta objetiva, sem
                empurrar escopo desnecessário.
              </p>
              <div className='mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row'>
                <a
                  href='https://www.linkedin.com/in/s%C3%A1vio-pal%C3%A1cio-fontes-3924aa16b/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='inline-flex items-center justify-center rounded-full bg-[#ffc34d] px-8 py-4 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5'
                >
                  Solicitar consultoria gratuita
                </a>
                <a
                  href='#inicio'
                  className='inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10'
                >
                  Voltar ao topo
                </a>
              </div>
              <p className='mt-10 text-xs uppercase tracking-[0.22em] text-slate-300/80'>
                © {new Date().getFullYear()} Fontes Dev. Soluções digitais com
                foco em produto, operação e crescimento.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
