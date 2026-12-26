import type { Metadata } from 'next';
import AdminCmsClient from '@/components/AdminCmsClient';

export const metadata: Metadata = {
  title: 'Website Content Manager | Dr. Jeinner Guerra',
  description: 'No-code blog, review, affiliate link, and clinic content manager for Meta Muse & Dr. Jeinner Guerra.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <>
      <section id="subheader" className="bg-color-op-1 text-center">
        <div className="container relative z-2">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <h1>No-Code Website Content Manager</h1>
              <p className="mb-0 op-8">
                Manage Blogs, Reviews, Affiliate /order/ Links, and Clinic Copy — synced with Meta Muse MCP
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <AdminCmsClient />
        </div>
      </section>
    </>
  );
}
