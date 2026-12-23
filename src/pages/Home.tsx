import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileSearch,
  MapPin,
  Phone,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { useContent } from '../lib/content-context'
import { ArticleCard, ArrowLink, Checklist, LawyerCard } from '../components/ui'
import { ContactBanner } from '../components/Layout'
import RollingShowcase from '../components/RollingShowcase'
import { CompanyCards } from './Companies'
import type { LandingData, PublicData } from '../lib/types'
import { companyPath } from '../../shared/seo.mjs'

const quickLinks = [
  { to: '/companies', title: '사기업체 정보', description: '업체명과 피해 유형 검색', icon: FileSearch },
  { to: '/practice', title: '피해 유형 확인', description: '내 상황에 맞는 업무 분야', icon: ShieldCheck },
  { to: '/cases', title: '상황별 사례', description: '비슷한 상황의 대응 쟁점', icon: Scale },
  { to: '/guides', title: '상담 준비 안내', description: '상담 전 확인할 자료', icon: BookOpen },
]

function RecentCompanies({ data }: { data?: PublicData['homeCompanies'] }) {
  return (
    <section className="section container home-directory" aria-labelledby="recent-companies-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">사기업체 정보</p>
          <h2 id="recent-companies-title">최근 등록된 업체</h2>
          <p className="muted">업체명을 선택하면 관련 정보와 대응 안내를 확인할 수 있습니다.</p>
        </div>
        <ArrowLink to="/companies">전체 업체 보기</ArrowLink>
      </div>
      <div className="home-directory-list">
        <div className="home-directory-row home-directory-head" aria-hidden="true">
          <span>업체명</span>
          <span>피해 유형</span>
          <span>등록일</span>
          <span />
        </div>
        {data?.items.map((item) => (
          <Link className="home-directory-row" to={companyPath(item)} key={item.id}>
            <strong>{item.name}</strong>
            <span className="home-company-type">{item.service}</span>
            <time dateTime={item.createdAt}>{item.createdAt?.slice(0, 10)}</time>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
        {!data?.items.length && (
          <div className="home-directory-empty">
            <FileSearch size={28} strokeWidth={1.5} aria-hidden="true" />
            <strong>{data ? '등록된 업체 정보가 없습니다.' : '업체 정보를 불러오는 중입니다.'}</strong>
            <p>업체명 검색 또는 상담을 통해 현재 상황을 확인할 수 있습니다.</p>
            <ArrowLink to="/companies">업체 정보 검색</ArrowLink>
          </div>
        )}
      </div>
    </section>
  )
}

// 일반 홈과 광고 랜딩이 같은 화면을 공유하며, landing이 있으면 키워드와 관련 업체를 추가합니다.
export default function Home({ landing }: { landing?: LandingData | null }) {
  const { articles, settings, rollingCases = [], homeCompanies, path } = useContent(),
    practices = articles.filter((a) => a.kind === 'practice'),
    guides = articles.filter((a) => a.kind === 'guide'),
    faqs = articles.filter((a) => a.kind === 'faq'),
    cases = articles.filter((a) => a.kind === 'case'),
    lawyers = articles.filter((a) => a.kind === 'lawyer')
  const [headline, ...accentLines] = settings.heroTitle.split('\n')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => {
    if (path !== pathname) window.dispatchEvent(new Event('content-updated'))
  }, [path, pathname])
  return (
    <>
      <section className="home-hero">
        <div className="container hero-inner">
          <div className="hero-main">
            <div className="hero-copy" data-reveal-group>
              <p className="eyebrow">금융사기 피해 법률상담 · 법무법인 나란</p>
              {landing && <p className="landing-keyword">{landing.keyword}</p>}
              <h1>
                {headline}
                {accentLines.length > 0 && (
                  <>
                    {'\n'}
                    <span className="hero-accent">{accentLines.join('\n')}</span>
                  </>
                )}
              </h1>
              <p className="hero-description">{settings.heroDescription}</p>
              <div className="hero-actions">
                <Link className="button" to="/consultation">
                  내 상황 상담하기 <ArrowRight size={19} />
                </Link>
                <a className="button outline hero-phone" href={`tel:${settings.phone}`}>
                  <Phone size={18} /> 전화 상담 {settings.phone}
                </a>
              </div>
              <p className="hero-hours">{settings.hours}</p>
            </div>
            <div className="hero-search-panel" data-reveal>
              <div className="hero-search-icon">
                <FileSearch size={27} strokeWidth={1.6} />
              </div>
              <h2>피해 업체 검색</h2>
              <p>업체명, 플랫폼명 또는 피해 유형을 검색하세요.</p>
              <form
                className="hero-search-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  const keyword = query.trim()
                  navigate(keyword ? `/companies?q=${encodeURIComponent(keyword)}` : '/companies')
                }}
              >
                <label className="hero-search-field">
                  <Search size={21} aria-hidden="true" />
                  <input
                    type="search"
                    aria-label="피해 업체 검색"
                    placeholder="업체명 또는 피해 유형 입력"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <button className="button" type="submit">
                  검색 <ArrowRight size={18} />
                </button>
              </form>
              <div className="hero-search-footer">
                <span>
                  {homeCompanies ? (
                    <>
                      등록된 업체 정보 <strong>{homeCompanies.count.toLocaleString('ko-KR')}건</strong>
                    </>
                  ) : (
                    '등록 업체 정보 조회'
                  )}
                </span>
                <ArrowLink to="/companies">전체 목록</ArrowLink>
              </div>
            </div>
          </div>
          <nav className="quick-links" aria-label="주요 서비스 바로가기" data-reveal-group>
            {quickLinks.map(({ to, title, description, icon: Icon }) => (
              <Link to={to} key={to}>
                <Icon className="quick-icon" size={25} strokeWidth={1.7} />
                <span className="quick-copy">
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </nav>
        </div>
      </section>
      {landing && landing.companies.length > 0 && (
        <section className="section container landing-results">
          <p className="eyebrow" data-reveal>
            RELATED INFORMATION
          </p>
          <div className="section-heading" data-reveal>
            <h2>“{landing.keyword}” 관련 정보</h2>
            <ArrowLink to="/companies">업체 정보 전체 보기</ArrowLink>
          </div>
          <CompanyCards items={landing.companies} />
        </section>
      )}
      <RecentCompanies data={homeCompanies} />
      {lawyers.length > 0 && (
        <section className="section light-section">
          <div className="container">
            <div className="home-section-heading" data-reveal-group>
              <p className="eyebrow">담당 변호사</p>
              <h2>
                당신의 이야기를 듣는,
                <br />
                나란의 변호사.
              </h2>
              <p>사건의 맥락을 이해하고 대응의 방향을 함께 찾겠습니다.</p>
            </div>
            <div className="lawyer-grid" data-reveal-group>
              {lawyers.map((lawyer) => (
                <LawyerCard key={lawyer.id} article={lawyer} />
              ))}
            </div>
            <div className="section-link-center">
              <ArrowLink to="/lawyers">담당 변호사 전체 보기</ArrowLink>
            </div>
          </div>
        </section>
      )}
      <section className="section container">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">업무 분야</p>
          <h2>어떤 상황을 겪고 계신가요?</h2>
          <p>지금의 상황에서, 대응의 출발점을 찾습니다.</p>
        </div>
        <div className="card-grid practice-grid" data-reveal-group>
          {practices.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/practice">업무 분야 전체 보기</ArrowLink>
        </div>
      </section>
      <RollingShowcase items={rollingCases} />
      <section className="section sage">
        <div className="container promise-grid">
          <div className="promise-visual" data-reveal="left">
            <img src="/images/consultation.webp" alt="상담 자료를 함께 살펴보는 모습" loading="lazy" />
            <div className="promise-quote">
              듣는 것에서 시작해,
              <br />
              함께 걷는 법률.
            </div>
            <span>NARAN LAW FIRM</span>
          </div>
          <div className="promise-copy" data-reveal="right" data-reveal-delay="120">
            <p className="eyebrow">나란의 약속</p>
            <h2>
              사건 너머의 일상까지
              <br />
              생각합니다.
            </h2>
            <p>
              불안은 덜고, 방향은 선명하게.
              <br />
              복잡한 상황을 함께 짚어 갑니다. 나란이 지향하는 법률 상담의 방식입니다.
            </p>
            <Checklist
              items={[
                '불안한 마음까지 충분히 듣겠습니다.',
                '가능성과 한계를 함께 설명하겠습니다.',
                '필요한 대응을 차근차근 안내하겠습니다.',
              ]}
            />
            <Link className="button" to="/about">
              나란 소개 보기
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">상황별 사례 안내</p>
          <h2>
            상황은 달라도,
            <br />
            확인할 질문은 있습니다.
          </h2>
          <p>가상 예시 · 실제 수임 실적이나 결과가 아닙니다.</p>
        </div>
        <div className="card-grid" data-reveal-group>
          {[cases[0], cases[5], cases[10]].filter(Boolean).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/cases">사례 안내 전체 보기</ArrowLink>
        </div>
      </section>
      <section className="section sage">
        <div className="container">
          <div className="home-section-heading" data-reveal-group>
            <p className="eyebrow">소식·가이드</p>
            <h2>상담을 준비하는 당신에게.</h2>
          </div>
          <div className="card-grid" data-reveal-group>
            {guides.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <div className="section-link-center">
            <ArrowLink to="/guides">소식·가이드 전체 보기</ArrowLink>
          </div>
        </div>
      </section>
      <section className="section container faq-section">
        <div className="home-section-heading" data-reveal-group>
          <p className="eyebrow">자주 묻는 질문</p>
          <h2>상담 전, 궁금한 점부터.</h2>
        </div>
        <div className="faq-list" data-reveal-group>
          {faqs.slice(0, 3).map((f, i) => (
            <details key={f.id} open={i === 0}>
              <summary>
                {f.title}
                <span>+</span>
              </summary>
              <p>{f.body}</p>
            </details>
          ))}
        </div>
        <div className="section-link-center">
          <ArrowLink to="/faq">질문 전체 보기</ArrowLink>
        </div>
      </section>
      <section className="section light-section home-offices">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">오시는 길</p>
              <h2>나란을 만나는 방법</h2>
              <p className="muted">방문 전 전화로 상담 일정을 예약해 주세요.</p>
            </div>
            <ArrowLink to="/contact">상담 및 방문 안내</ArrowLink>
          </div>
          <div className="office-grid">
            {[
              { title: '본사무소', address: settings.address },
              { title: '분사무소', address: settings.branchAddress },
            ]
              .filter(({ address }) => address)
              .map(({ title, address }) => (
                <div className="office-card" key={title}>
                  <MapPin size={25} strokeWidth={1.6} />
                  <div>
                    <h3>{title}</h3>
                    <p>{address}</p>
                  </div>
                  <a
                    className="arrow-link"
                    href={`https://map.naver.com/p/search/${encodeURIComponent(address)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    지도 보기 <ArrowUpRight size={16} />
                  </a>
                </div>
              ))}
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  )
}
