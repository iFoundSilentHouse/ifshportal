import HorrorLink from '@/components/horrorlink';
import FirstLevelText from '@/components/firstleveltext';
import Image from 'next/image';

// images
import kir_kon from "@/assets/images/kir_kon.gif"
import koshka_love from "@/assets/images/koshka_love.gif"
export default function Links() {
  const externalSites = [
    {
      id: 1,
      name: 'Конорама',
      url: 'http://konorama.ru/',
      description: '',
      icon: kir_kon,
      tags: ['']
    },
    {
      id: 2,
      name: 'Systers of mercy',
      url: 'https://www.the-sisters-of-mercy.com/',
      description: 'My favourite music band website',
      tags: ['Music']
    },
    {
      id: 3,
      name: 'Koshka\'s kingdom',
      url: 'https://koshka.love/index.html',
      description: '',
      icon: koshka_love,
      tags: []
    }
  ];

  return (
    <FirstLevelText>
        <h2 className="section-title"></h2>
        <div className="links-grid grid text-l w-full">
          {externalSites.map(site => (
            <HorrorLink
              key={site.id}
              href={site.url}
              className="site-card px-1 py-1 hover:text-blue-500 hover:underline mb-2.5"
            >
              <div className="card-content">
                <div className="icon-container">
                  {site.icon 
                  ? (
                    <Image 
                      src={site.icon}
                      alt={`${site.name}`}
                      title={site.name}
                      className="site-icon"
                    />)
                  : (<p>{site.name}</p>)
                  }
                </div>
                
                <div className="site-info">
                  <p className="site-description">{site.description}</p>
                  <div className="tags-container">
                    {site.tags.map((tag, index) => tag ? (
                      <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-600 text-white"
>{tag}</span>
                    ) : '')}
                  </div>
                </div>
              </div>
            </HorrorLink>
          ))}
        </div>
    </FirstLevelText>
  );
};