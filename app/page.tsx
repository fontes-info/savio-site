import Image from 'next/image';

const services = [
  {
    title: 'Aplicativos Mobile',
    description:
      'Criação, manutenção e publicação de apps com React Native e Flutter. Presença garantida na App Store e Google Play.',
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
    title: 'Sistemas Web & Dashboards',
    description:
      'Plataformas robustas com React, Next.js, Vue.js e Angular. Painéis inteligentes para tomada de decisão baseada em dados.',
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
    title: 'APIs & Back-end Escalável',
    description:
      'Ecossistemas seguros e rápidos com Node.js, Python (Django) e PHP (Laravel). Performance, segurança e integração fluida.',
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
    title: 'Automação & Inteligência',
    description:
      'Automação de fluxos com N8N: disparos via WhatsApp, integração de CRM e redução de custo operacional.',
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
    title: 'Infraestrutura & DevOps',
    description:
      'Ambientes isolados e seguros com Docker e Portainer. Escalabilidade e manutenção contínua em servidores VPS.',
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
    title: 'Qualidade & Performance',
    description:
      'Testes automatizados com Cypress e Jest. SEO e Web Vitals para landing pages que convertem e ranqueiam.',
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

const projects = [
  {
    name: 'Preço do Gás',
    description: 'Sistema de logística de grande escala',
  },
  {
    name: 'Branco & Oliveira',
    description: 'Solução de gestão interna empresarial',
  },
];

export default function Home() {
  return (
    <div className='flex flex-col flex-1 items-center font-sans'>
      {/* Hero */}
      <section className='w-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 dark:from-black dark:via-zinc-900 dark:to-black'>
        <div className='mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-24 md:flex-row md:gap-16 md:py-32'>
          <div className='relative shrink-0'>
            <div className='absolute -inset-1 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-400 blur-sm' />
            <Image
              src='/profile.webp'
              alt='Sávio Palácio Fontes'
              width={180}
              height={180}
              priority
              className='relative rounded-full object-cover ring-2 ring-white/10'
            />
          </div>

          <div className='flex flex-col items-center gap-5 text-center md:items-start md:text-left'>
            <span className='inline-block rounded-full bg-emerald-500/10 px-4 py-1.5 text-sm font-medium tracking-wide text-emerald-400'>
              Software House
            </span>
            <h1 className='text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl'>
              Transformamos ideias em{' '}
              <span className='bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent'>
                produtos digitais
              </span>
            </h1>
            <p className='max-w-lg text-lg leading-relaxed text-zinc-400'>
              Soluções escaláveis e eficientes. Experiência consolidada em
              diversas frentes do desenvolvimento de software.
            </p>
            <div className='flex flex-wrap gap-3 pt-2'>
              <a
                href='https://www.linkedin.com/in/s%C3%A1vio-pal%C3%A1cio-fontes-3924aa16b/'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-600'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                  className='size-4'
                >
                  <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.978 0 1.778-.773 1.778-1.729V1.729C24 .774 23.2 0 22.222 0h.003z' />
                </svg>
                LinkedIn
              </a>
              <a
                href='#servicos'
                className='inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/5'
              >
                Conheça nossos serviços
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={2}
                  stroke='currentColor'
                  className='size-4'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3'
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id='servicos' className='w-full bg-white dark:bg-zinc-950'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:py-28'>
          <div className='mb-14 text-center'>
            <h2 className='text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl'>
              Principais Áreas de Atuação
            </h2>
            <p className='mt-3 text-lg text-zinc-500 dark:text-zinc-400'>
              Cobertura completa do ciclo de desenvolvimento de software
            </p>
          </div>

          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {services.map((service) => (
              <div
                key={service.title}
                className='group rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-emerald-500/40'
              >
                <div className='mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3 text-emerald-500'>
                  {service.icon}
                </div>
                <h3 className='mb-2 text-lg font-semibold text-zinc-900 dark:text-white'>
                  {service.title}
                </h3>
                <p className='mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>
                  {service.description}
                </p>
                <div className='flex flex-wrap gap-1.5'>
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className='rounded-full bg-zinc-200/70 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className='w-full bg-zinc-50 dark:bg-zinc-900/50'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:py-28'>
          <div className='mb-14 text-center'>
            <h2 className='text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl'>
              Por que nos escolher?
            </h2>
          </div>

          <div className='grid gap-8 sm:grid-cols-3'>
            <div className='flex flex-col items-center gap-4 text-center'>
              <div className='flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={1.5}
                  stroke='currentColor'
                  className='size-7'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0'
                  />
                </svg>
              </div>
              <h3 className='text-lg font-semibold text-zinc-900 dark:text-white'>
                Experiência Prática
              </h3>
              <p className='text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>
                Atuação em projetos reais de grande escala, desde sistemas de
                logística até soluções de gestão interna.
              </p>
            </div>

            <div className='flex flex-col items-center gap-4 text-center'>
              <div className='flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={1.5}
                  stroke='currentColor'
                  className='size-7'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6'
                  />
                </svg>
              </div>
              <h3 className='text-lg font-semibold text-zinc-900 dark:text-white'>
                Foco no Negócio
              </h3>
              <p className='text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>
                Não apenas escrevemos código; entendemos a regra de negócio para
                entregar soluções que resolvem problemas reais.
              </p>
            </div>

            <div className='flex flex-col items-center gap-4 text-center'>
              <div className='flex size-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500'>
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={1.5}
                  stroke='currentColor'
                  className='size-7'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342'
                  />
                </svg>
              </div>
              <h3 className='text-lg font-semibold text-zinc-900 dark:text-white'>
                Histórico de Excelência
              </h3>
              <p className='text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>
                Formação sólida com destaque acadêmico em tecnologias emergentes
                como Blockchain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className='w-full bg-white dark:bg-zinc-950'>
        <div className='mx-auto max-w-6xl px-6 py-20 md:py-28'>
          <div className='mb-14 text-center'>
            <h2 className='text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl'>
              Projetos em Destaque
            </h2>
          </div>

          <div className='mx-auto grid max-w-2xl gap-6 sm:grid-cols-2'>
            {projects.map((project) => (
              <div
                key={project.name}
                className='rounded-2xl border border-zinc-200 p-8 text-center dark:border-zinc-800'
              >
                <h3 className='text-xl font-semibold text-zinc-900 dark:text-white'>
                  {project.name}
                </h3>
                <p className='mt-2 text-sm text-zinc-500 dark:text-zinc-400'>
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / CTA */}
      <footer className='w-full bg-zinc-900 dark:bg-black'>
        <div className='mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center'>
          <h2 className='text-2xl font-bold text-white sm:text-3xl'>
            Vamos construir algo juntos?
          </h2>
          <p className='max-w-md text-zinc-400'>
            Entre em contato e descubra como podemos transformar a sua ideia em
            um produto digital de sucesso.
          </p>
          <a
            href='https://www.linkedin.com/in/s%C3%A1vio-pal%C3%A1cio-fontes-3924aa16b/'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600'
          >
            Entrar em contato
          </a>
          <p className='mt-8 text-xs text-zinc-600'>
            &copy; {new Date().getFullYear()} Sávio Palácio Fontes. Todos os
            direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
