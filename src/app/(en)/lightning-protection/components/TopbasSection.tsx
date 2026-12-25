import React from 'react';
import ScrollReveal from '@/app/components/ScrollReveal';
import ProductSpecCard from './ProductSpecCard';
import {
  siriusSpecs,
  umbraEcoSpecs,
  spdSpecs,
  copperEarthRodSpecs,
  giEarthRodSpecs,
  carbomaxxSpecs,
  conventionalArresterSpecs,
  earthPitCoverSpecs,
  frpEarthPitCoverSpecs,
  productHref,
} from '@/lib/products';
import type { Locale } from '@/i18n/config';
import { t } from '@/i18n/translate';

export default function TopbasSection({ locale = 'en' }: { locale?: Locale }) {
  const _ = (text: string) => t(locale, text);
  return (
    <section className="py-20 bg-card border-t border-border" aria-label={_("TOPBAS products")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-14">
          <div className="flex items-start gap-4">
            <div>
              <span className="section-label">{_("Authorised Supplier")}</span>
              <h2 className="text-section-heading font-800 text-foreground mt-2">
                {_("TOPBAS Lightning Protection Products")}
              </h2>
              <p className="text-base text-muted-foreground mt-3 max-w-2xl leading-relaxed">
                {_("Henel Engineers is an authorised supplier of TOPBAS lightning protection products, imported from Turkey. TOPBAS manufactures a range of ESE lightning arresters and lightning protection accessories for global markets.")}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* ESE Lightning Arresters Subheading */}
        <ScrollReveal className="mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("ESE Lightning Arresters")}
          </h3>
        </ScrollReveal>

        {/* TOPBAS SIRIUS Product */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/sirius-ese-lightning-arrester.webp"
          imageAlt="TOPBAS SIRIUS ESE lightning arrester, stainless steel early streamer emission air terminal"
          badge="TOPBAS SIRIUS"
          productLine="ESE Lightning Arrester"
          tagline="Imported from Turkey"
          specsHeading="Technical Specifications"
          specsSubtitle="TOPBAS SIRIUS ESE Lightning Arrester"
          specs={siriusSpecs}
          note="Specifications are sourced from TOPBAS product documentation. Consult the official TOPBAS datasheet and a qualified engineer for project-specific design decisions. Henel Engineers does not independently certify these specifications."
          detailsHref={productHref('topbas-sirius-ese-lightning-arrester')}
        />

        {/* UMBRAECO ESE Lightning Arrester Product */}
        <ProductSpecCard
          locale={locale}
          imageSrc="/assets/images/lyra-ese-lightning-arrester.webp"
          imageAlt="UMBRAECO non-electronic ESE lightning arrester"
          badge="UMBRAECO"
          productLine="ESE Lightning Arrester"
          tagline="Non-Electronic ESE"
          specsHeading="Features"
          specsSubtitle="UMBRAECO ESE Lightning Arrester"
          specs={umbraEcoSpecs}
          note="Designed and tested as per NF C 17-102 (2011) Standard. Consult a qualified engineer for project-specific design decisions."
          detailsHref={productHref('umbraeco-ese-lightning-arrester')}
        />

        {/* Surge Protection Devices (SPD) Subheading */}
        <ScrollReveal className="mt-16 mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("Surge Protection Devices (SPD)")}
          </h3>
        </ScrollReveal>

        {/* SPD Product */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/type-1-2-spd.webp"
          imageAlt="Type 1 + 2 three-phase surge protection device for electrical panels"
          badge="SPD"
          productLine="Surge Protection Device"
          tagline="Type 1 + 2 SPD, Three Phase"
          specsHeading="Technical Specifications"
          specsSubtitle="Surge Protection Device (SPD)"
          specs={spdSpecs}
          note="Consult a qualified engineer for project-specific design decisions."
          detailsHref={productHref('type-1-2-surge-protection-device')}
        />

        {/* Earth Rods Subheading */}
        <ScrollReveal className="mt-4 mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("Earth Rods")}
          </h3>
        </ScrollReveal>

        {/* Copper Bonded Earth Rod */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/copper-earth-rod.webp"
          imageAlt="Copper bonded earth rod for earthing and grounding installations"
          badge="Copper Bonded Earth Rod"
          productLine="Copper Bonded Earth Rod"
          tagline="Earthing Electrode"
          specsSubtitle="Copper Bonded Earth Rod"
          specs={copperEarthRodSpecs}
          detailsHref={productHref('copper-bonded-earth-rod')}
        />

        {/* GI Earth Rod */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/gi-earth-rod.webp"
          imageAlt="GI earth rod, galvanised iron earthing rod for grounding installations"
          badge="GI Earth Rod"
          productLine="GI Earth Rod"
          tagline="Earthing Electrode"
          specsSubtitle="GI Earth Rod"
          specs={giEarthRodSpecs}
          detailsHref={productHref('gi-earth-rod')}
        />

        {/* Earthing Compound Subheading */}
        <ScrollReveal className="mt-4 mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("Earthing Compound")}
          </h3>
        </ScrollReveal>

        {/* CARBOMAXX Earthing Compound */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/carbomaxx-earthing-compound.webp"
          imageAlt="CARBOMAXX earthing compound bag, backfill compound for earthing pits"
          badge="CARBOMAXX"
          productLine="Earthing Compound"
          tagline="TOPBAS Earthing Compound"
          specsSubtitle="CARBOMAXX Earthing Compound"
          specs={carbomaxxSpecs}
          detailsHref={productHref('carbomaxx-earthing-compound')}
        />

        {/* Conventional Lightning Arresters Subheading */}
        <ScrollReveal className="mt-4 mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("Conventional Lightning Arresters")}
          </h3>
        </ScrollReveal>

        {/* Copper Bonded Conventional Lightning Arrester */}
        <ProductSpecCard
          locale={locale}
          className="mb-16"
          imageSrc="/assets/images/copper-spike-lightning-arrester.webp"
          imageAlt="Copper bonded conventional lightning arrester with mounting base"
          badge="Copper Bonded"
          productLine="Copper Bonded Conventional Lightning Arrester"
          tagline="External Lightning Protection"
          specsSubtitle="Copper Bonded Conventional Lightning Arrester"
          specs={conventionalArresterSpecs}
          detailsHref={productHref('copper-bonded-conventional-lightning-arrester')}
        />

        {/* Earth Pit Chambers Subheading */}
        <ScrollReveal className="mt-4 mb-10">
          <h3 className="text-xl font-800 text-foreground border-b border-border pb-3">
            {_("Earth Pit Chambers")}
          </h3>
        </ScrollReveal>

        {/* Earth Pit Cover */}
        <ProductSpecCard
          locale={locale}
          imageSrc="/assets/images/earth-pit-cover.webp"
          imageAlt="Earth pit cover chamber, polyplastic earthing pit cover with lid"
          badge="Earth Pit Cover"
          productLine="Earth Pit Chamber Cover"
          tagline="Earthing Pit Cover"
          specsSubtitle="Earth Pit Cover"
          specs={earthPitCoverSpecs}
          detailsHref={productHref('earth-pit-cover')}
        />

        {/* FRP Earth Pit Cover */}
        <ProductSpecCard
          locale={locale}
          className="mt-16"
          imageSrc="/assets/images/frp-earth-pit-cover.webp"
          imageAlt="FRP earth pit cover chamber, corrosion resistant earthing pit cover with green lid"
          badge="FRP Earth Pit Cover"
          productLine="Earth Pit Chamber Cover"
          tagline="Earthing Pit Cover"
          specsSubtitle="FRP Earth Pit Cover"
          specs={frpEarthPitCoverSpecs}
          detailsHref={productHref('frp-earth-pit-cover')}
        />
      </div>
    </section>
  );
}
