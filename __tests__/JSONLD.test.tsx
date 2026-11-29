import React from 'react';
import { render } from '@testing-library/react';
import JSONLD from '../src/components/JSONLD';

describe('JSONLD component', () => {
  it('includes paymentAccepted in generated JSON-LD script', () => {
    const { container } = render(React.createElement(JSONLD, { pathname: '/' }));
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeTruthy();
    const json = JSON.parse(script?.textContent || '{}');
    const jsonString = JSON.stringify(json);
    expect(jsonString).toContain('paymentAccepted');
  });

  it('includes AggregateRating schema with ratingValue 4.9 for SERP rich snippet review stars', () => {
    const { container } = render(React.createElement(JSONLD, { pathname: '/' }));
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).toBeTruthy();
    const json = JSON.parse(script?.textContent || '{}');
    const businessNode = json['@graph'].find((item: any) => 
      Array.isArray(item['@type']) && item['@type'].includes('ApartmentComplex')
    );
    expect(businessNode).toBeDefined();
    expect(businessNode.aggregateRating).toBeDefined();
    expect(businessNode.aggregateRating['@type']).toBe('AggregateRating');
    expect(businessNode.aggregateRating.ratingValue).toBe('4.9');
    expect(businessNode.aggregateRating.reviewCount).toBe('384');
  });

  it('resolves Marathi language and project schemas on /mr and /mr-* routes with canonical home breadcrumb', () => {
    const { container: mrHome } = render(React.createElement(JSONLD, { pathname: '/mr' }));
    const mrHomeJson = JSON.parse(mrHome.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
    const mrWebPage = mrHomeJson['@graph'].find((item: any) => item['@type'] === 'WebPage');
    expect(mrWebPage.inLanguage).toBe('mr-IN');

    const { container: mrProj } = render(
      React.createElement(JSONLD, { pathname: '/mr-paranjape-blue-ridge-promenade-hinjewadi-pune' })
    );
    const mrProjJson = JSON.parse(mrProj.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
    const breadcrumb = mrProjJson['@graph'].find((item: any) => item['@type'] === 'BreadcrumbList');
    const apartments = mrProjJson['@graph'].filter((item: any) => item['@type'] === 'Apartment');
    expect(breadcrumb.itemListElement[0].item).toBe('https://paranjapeblueridge.com/');
    expect(apartments.length).toBeGreaterThan(0);
    expect(mrProjJson['@graph'].some((item: any) => JSON.stringify(item).includes('www.paranjapeblueridge.com'))).toBe(false);
  });

  it('maps /blue-ridge breadcrumb segment to /blue-ridge/ongoing-projects instead of 404 /blue-ridge', () => {
    const { container: prom } = render(React.createElement(JSONLD, { pathname: '/blue-ridge/promenade' }));
    const promJson = JSON.parse(prom.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
    const promBc = promJson['@graph'].find((item: any) => item['@type'] === 'BreadcrumbList');
    const urls = promBc.itemListElement.map((el: any) => el.item);
    expect(urls).toContain('https://paranjapeblueridge.com/blue-ridge/ongoing-projects');
    expect(urls).toContain('https://paranjapeblueridge.com/blue-ridge/promenade');
    expect(urls).not.toContain('https://paranjapeblueridge.com/blue-ridge');

    const { container: ongoing } = render(React.createElement(JSONLD, { pathname: '/blue-ridge/ongoing-projects' }));
    const ongoingJson = JSON.parse(ongoing.querySelector('script[type="application/ld+json"]')?.textContent || '{}');
    const ongoingBc = ongoingJson['@graph'].find((item: any) => item['@type'] === 'BreadcrumbList');
    const ongoingUrls = ongoingBc.itemListElement.map((el: any) => el.item);
    expect(ongoingUrls).toEqual([
      'https://paranjapeblueridge.com/',
      'https://paranjapeblueridge.com/blue-ridge/ongoing-projects',
    ]);
  });
});
