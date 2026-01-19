'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
      
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "웹 개발",
      subtitle: "Web Development",
      description: "최신 기술로 구축된 현대적이고 반응형 웹사이트"
    },
    {
      title: "모바일 앱 개발",
      subtitle: "Mobile App Development",
      description: "iOS와 Android를 위한 네이티브 및 크로스 플랫폼 애플리케이션"
    },
    {
      title: "맞춤형 소프트웨어",
      subtitle: "Custom Software Solutions",
      description: "비즈니스 요구사항에 맞춘 맞춤형 소프트웨어 솔루션"
    },
    {
      title: "UI/UX 디자인",
      subtitle: "UI/UX Design",
      description: "사용자가 좋아하는 아름답고 직관적인 인터페이스"
    },
    {
      title: "클라우드 서비스",
      subtitle: "Cloud Services",
      description: "확장 가능한 클라우드 인프라 및 배포 솔루션"
    },
    {
      title: "컨설팅",
      subtitle: "Consulting",
      description: "프로젝트를 위한 전문적인 기술 지도 및 전략적 계획"
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 px-6 py-6 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}>
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black">cram studio</h1>
          <div className="flex gap-6 text-sm items-center">
            <button className="w-9 h-9 rounded-full border border-black flex items-center justify-center hover:bg-gray-100 transition-colors text-xs">
              홈
            </button>
            <a href="#about" className="hover:opacity-60 transition-opacity">소개</a>
            <a href="#services" className="hover:opacity-60 transition-opacity">서비스</a>
            <a href="#contact" className="hover:opacity-60 transition-opacity">문의</a>
            <span className="text-gray-400">|</span>
            <button className="hover:opacity-60 transition-opacity">프레스룸</button>
            <button className="flex items-center gap-1 hover:opacity-60 transition-opacity">
              <span>🌐</span> Language
            </button>
            <button className="hover:opacity-60 transition-opacity">🔍 검색</button>
            <button className="hover:opacity-60 transition-opacity">☰ 모든 메뉴</button>
          </div>
        </nav>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>

      {/* Important Notice Section */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">중요한 공지</h2>
        <ul className="space-y-3 text-sm">
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span className="underline hover:no-underline cursor-pointer">
              2026년 1월 19일부터 모든 견적 문의는 유효기간이 명시되며, 그 후에는 「마이너리 보험증」이나 「자격 확인서」로 보험증을 받을 수 있습니다.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span className="underline hover:no-underline cursor-pointer">
              디지털 청 직원을 사칭하는 수상한 전화에 주의하십시오
            </span>
          </li>
        </ul>
      </section>

      {/* Services Section */}
      <section id="services" className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-8">서비스</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-2xl p-8 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{service.subtitle}</p>
              <p className="text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">CRAM STUDIO 소개</h2>
          <div className="bg-white rounded-2xl p-8">
            <p className="text-base leading-relaxed mb-4">
              CRAM STUDIO는 혁신적인 소프트웨어 솔루션을 제공하는 전문 개발 회사입니다.
            </p>
            <p className="text-base leading-relaxed">
              우리는 비즈니스 성장을 촉진하는 혁신적인 소프트웨어 솔루션을 만듭니다.
              개념부터 배포까지, 모든 단계에서 품질을 제공합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">문의하기</h2>
        <div className="bg-gray-50 rounded-2xl p-8">
          <p className="text-base mb-6 leading-relaxed">
            프로젝트에 대한 아이디어가 있으신가요? 저희가 듣고 싶습니다.
            연락주시면 함께 멋진 것을 만들어봅시다.
          </p>
          <div className="space-y-3 text-sm">
            <p>
              <span className="font-bold">이메일:</span>{" "}
              <a href="mailto:contact@cramstudio.com" className="underline hover:no-underline">
                contact@cramstudio.com
              </a>
            </p>
            <p>
              <span className="font-bold">전화:</span>{" "}
              <a href="tel:+1234567890" className="underline hover:no-underline">
                +1 (234) 567-890
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-8 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-sm mb-3">회사 소개</h3>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:underline">회사 개요</a></li>
                <li><a href="#" className="hover:underline">채용 정보</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm mb-3">서비스</h3>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:underline">웹 개발</a></li>
                <li><a href="#" className="hover:underline">앱 개발</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm mb-3">지원</h3>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:underline">문의하기</a></li>
                <li><a href="#" className="hover:underline">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm mb-3">소셜</h3>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="hover:underline">Twitter</a></li>
                <li><a href="#" className="hover:underline">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="text-xs text-gray-600 pt-8 border-t border-gray-200">
            <p>&copy; 2026 CRAM STUDIO. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-white border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
          aria-label="맨 위로"
        >
          ↑
        </button>
      )}
    </div>
  );
}
