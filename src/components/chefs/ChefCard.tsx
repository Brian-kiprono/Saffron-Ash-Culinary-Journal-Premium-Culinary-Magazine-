import { Link } from 'react-router-dom';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import type { ChefProfile } from '@/src/types/editorial';

export function ChefCard({ chef }: { chef: ChefProfile }) {
  return (
    <article className="group flex flex-col border-b border-[#e2ded4] pb-6">
      <Link to={`/chefs/${chef.slug}`} className="block">
        <EditorialMedia
          media={chef.portrait}
          title={chef.name}
          subtitle={chef.city}
          aspectClass="aspect-[3/4]"
        />
      </Link>
      <div className="mt-4 flex items-center gap-2 text-xs text-[#5c5850]">
        <span className="font-medium text-[#14532d]">{chef.city}</span>
        <span aria-hidden="true">·</span>
        <span>Contributor</span>
      </div>
      <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#161614]">
        <Link to={`/chefs/${chef.slug}`} className="hover:text-[#14532d]">
          {chef.name}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-medium text-[#5c5850]">{chef.role}</p>
      <p className="mt-2 text-sm leading-relaxed text-[#5c5850] line-clamp-3">
        {chef.specialty}
      </p>
    </article>
  );
}
