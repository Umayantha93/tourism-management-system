import { Head, router } from '@inertiajs/react';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { Pagination } from '@/components/Pagination';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { AdminReviewsProps } from '@/types';

export default function AdminReviews({ experiences }: AdminReviewsProps) {
    return (
        <PanelLayout role="admin" title="Reviews">
            <Head title="Reviews" />
            <div className="space-y-6">
                {experiences.data.map((experience) => (
                    <section key={experience.id} className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Badge variant={experience.status === 'approved' ? 'good' : experience.status === 'hidden' ? 'muted' : 'warn'}>{experience.status}</Badge>
                                <span className="text-sm text-muted-foreground">{experience.booking_reference}</span>
                            </div>
                            <div className="flex gap-2">
                                <Button type="button" size="sm" onClick={() => router.post(`/admin/reviews/${experience.id}`, { status: 'approved' })}>Approve</Button>
                                <Button type="button" size="sm" variant="outline" onClick={() => router.post(`/admin/reviews/${experience.id}`, { status: 'hidden' })}>Hide</Button>
                            </div>
                        </div>
                        <ExperienceGallery experience={experience} />
                    </section>
                ))}
            </div>
            <Pagination page={experiences} />
        </PanelLayout>
    );
}
