import type { ReactNode } from 'react';

interface PageIntroProps {
  title: string;
  summary: string;
  image: string;
  children?: ReactNode;
}

export function PageIntro({ title, summary, image, children }: PageIntroProps) {
  return (
    <header className="light-editorial-band">
      <div className="page-intro">
        <div>
          <h1 className="headline">{title}</h1>
          <p className="hero-intro">{summary}</p>
          {children}
        </div>
        <img src={image} alt="" />
      </div>
    </header>
  );
}
