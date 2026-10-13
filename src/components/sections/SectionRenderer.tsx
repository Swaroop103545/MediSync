import React from 'react';
import { Animated } from 'react-native';
import {
  CategoryChipItem,
  Doctor,
  HeroBannerItem,
  OfferStripItem,
  QuickActionItem,
  SectionConfig,
  ServiceItem,
} from '../../api/types';
import { SectionWrapper } from './SectionWrapper';
import { SectionEnter } from './SectionEnter';
import { HeroBannerSection } from './HeroBannerSection';
import { CategoryChipsSection } from './CategoryChipsSection';
import { QuickActionsSection } from './QuickActionsSection';
import { ServiceGridSection } from './ServiceGridSection';
import { DoctorCarouselSection } from './DoctorCarouselSection';
import { OfferStripSection } from './OfferStripSection';

export interface SectionRendererProps {
  section: SectionConfig;
  sectionIndex?: number;
  scrollY?: Animated.Value;
  onBookPress?: () => void;
  onSelectDoctor?: (doctor: Doctor) => void;
  onSelectService?: (service: ServiceItem) => void;
  onSelectCategory?: (category: CategoryChipItem) => void;
  onActionPress?: (action: QuickActionItem) => void;
  onOfferPress?: (offer: OfferStripItem) => void;
  onSeeAllServices?: () => void;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  sectionIndex = 0,
  scrollY,
  onBookPress,
  onSelectDoctor,
  onSelectService,
  onSelectCategory,
  onActionPress,
  onOfferPress,
  onSeeAllServices,
}) => {
  if (!section || !section.type) {
    return null;
  }

  switch (section.type) {
    case 'hero_banner':
      return (
        <SectionEnter id={section.id} sectionIndex={sectionIndex}>
          <HeroBannerSection
            items={section.items as HeroBannerItem[]}
            background={section.background}
            scrollY={scrollY}
            onBookPress={onBookPress}
          />
        </SectionEnter>
      );

    case 'category_chips':
      return (
        <SectionWrapper
          id={section.id}
          title={section.title}
          background={section.background}
          sectionIndex={sectionIndex}
          showHeader={Boolean(section.title)}
          bandPadding="normal"
        >
          <CategoryChipsSection
            items={section.items as CategoryChipItem[]}
            onSelectCategory={onSelectCategory}
          />
        </SectionWrapper>
      );

    case 'quick_actions':
      return (
        <SectionWrapper
          id={section.id}
          title={section.title}
          background={section.background}
          sectionIndex={sectionIndex}
          showHeader={Boolean(section.title)}
        >
          <QuickActionsSection
            items={section.items as QuickActionItem[]}
            onActionPress={onActionPress}
          />
        </SectionWrapper>
      );

    case 'offer_strip':
      return (
        <SectionWrapper
          id={section.id}
          title={section.title}
          background={section.background}
          sectionIndex={sectionIndex}
          showHeader={false}
          bandPadding="normal"
        >
          <OfferStripSection
            items={section.items as OfferStripItem[]}
            onOfferPress={onOfferPress}
          />
        </SectionWrapper>
      );

    case 'doctor_carousel':
      return (
        <SectionWrapper
          id={section.id}
          title={section.title}
          background={section.background}
          sectionIndex={sectionIndex}
          showAccentDot
        >
          <DoctorCarouselSection
            items={section.items as Doctor[]}
            onSelectDoctor={onSelectDoctor}
          />
        </SectionWrapper>
      );

    case 'service_grid':
      return (
        <SectionWrapper
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          seeAllLink={section.seeAllLink}
          onSeeAllPress={onSeeAllServices}
          showAccentDot
          background={section.background}
          sectionIndex={sectionIndex}
          bandPadding="generous"
        >
          <ServiceGridSection
            items={section.items as ServiceItem[]}
            trustBadges={section.trustBadges}
            onSelectService={onSelectService}
          />
        </SectionWrapper>
      );

    default:
      return null;
  }
};
