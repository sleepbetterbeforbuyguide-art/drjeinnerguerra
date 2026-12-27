import Link from 'next/link';
import { dentalServiceCategories } from '@/lib/dentalServices';

export default function ServiceIncludedChecklist({ categorySlug }: { categorySlug: string }) {
  const category = dentalServiceCategories.find((c) => c.slug === categorySlug);
  if (!category) return null;

  return (
    <section className="bg-light">
      <div className="container">
        <div className="row g-4 justify-content-center mb-4">
          <div className="col-lg-8 text-center">
            <div className="subtitle id-color mb-2">Included Services</div>
            <h2>Complete {category.title} Treatments</h2>
          </div>
        </div>
        <div className="row g-3">
          {category.treatments.map((item) => (
            <div key={item.name} className="col-lg-4 col-md-6">
              <div className="bg-white rounded-1 border p-4 h-100">
                <h3 className="h5 mb-2">
                  <i className="fa fa-check-circle text-success me-2"></i>
                  {item.name}
                </h3>
                <p className="fs-14 mb-0 text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link href="/services" className="btn-main btn-line">
            <span>View All 10 Dental Service Categories</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
