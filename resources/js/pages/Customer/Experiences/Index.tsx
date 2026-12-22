import { Head, Link } from '@inertiajs/react';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { CustomerExperiencesProps } from '@/types';

export default function CustomerExperiences({ experiences }: CustomerExperiencesProps) {
    return (
        <PanelLayout role="customer" title="Experiences">
            <Head title="Experiences" />
            <Button asChild>
                <Link href="/customer/experiences/create">Share a trip</Link>
            </Button>
            <div className="space-y-4">
                {experiences.map((experience) => (
                    <div key={experience.id} className="space-y-2">
                        <Badge variant={experience.status === 'approved' ? 'good' : experience.status === 'hidden' ? 'muted' : 'warn'}>{experience.status}</Badge>
                        <ExperienceGallery experience={experience} />
                    </div>
                ))}
                {experiences.length === 0 ? <p className="text-sm text-muted-foreground">Reviews you send stay here while the desk reads them.</p> : null}
            </div>
        </PanelLayout>
    );
}
