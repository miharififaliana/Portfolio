import { Form } from '@inertiajs/react';
import { LoaderCircle, Mail, Send, Linkedin, Github } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { store as storeContact } from '@/routes/contact';
import {
    portfolioCard,
    portfolioContainer,
    portfolioSection,
    portfolioSectionSubtitle,
    portfolioSectionTitle,
    portfolioSurfaceMuted,
} from './portfolio-layout';

interface ContactSectionProps {
    email: string;
    linkedin?: string | null;
    github?: string | null;
}

const fieldClassName = cn(
    'flex w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground sm:text-sm',
    'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
    'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
);

export default function ContactSection({
    email,
    linkedin,
    github,
}: ContactSectionProps) {
    return (
        <section
            id="contact"
            className={cn(
                portfolioSection,
                'scroll-mt-24',
                portfolioSurfaceMuted,
            )}
        >
            <div className={portfolioContainer}>
                <h2 className={cn(portfolioSectionTitle, 'mb-3 sm:mb-4')}>
                    Contact
                </h2>
                <p className={portfolioSectionSubtitle}>
                    Un projet, une collaboration ou une simple question ?
                    Écrivez-moi.
                </p>

                <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-5 lg:gap-10">
                    <aside className="lg:col-span-2">
                        <div
                            className={cn(
                                portfolioCard,
                                'bg-white dark:bg-gray-900',
                            )}
                        >
                            <h3 className="mb-4 text-base font-semibold sm:text-lg">
                                Me joindre
                            </h3>
                            <ul className="space-y-4 text-sm text-gray-600 sm:text-base dark:text-gray-300">
                                <li>
                                    <a
                                        href={`mailto:${email}`}
                                        className="inline-flex max-w-full items-start gap-3 break-all transition-colors hover:text-blue-600"
                                    >
                                        <Mail className="mt-0.5 size-5 shrink-0 text-blue-600" />
                                        <span>{email}</span>
                                    </a>
                                </li>
                                {linkedin && (
                                    <li>
                                        <a
                                            href={linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex max-w-full items-start gap-3 break-all transition-colors hover:text-blue-600"
                                        >
                                            <Linkedin className="mt-0.5 size-5 shrink-0 text-blue-600" />
                                            <span>{linkedin}</span>
                                        </a>
                                    </li>
                                )}
                                {github && (
                                    <li>
                                        <a
                                            href={github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex max-w-full items-start gap-3 break-all transition-colors hover:text-blue-600"
                                        >
                                            <Github className="mt-0.5 size-5 shrink-0 text-blue-600" />
                                            <span>{github}</span>
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </aside>

                    <div
                        className={cn(
                            portfolioCard,
                            'bg-white lg:col-span-3 dark:bg-gray-900',
                        )}
                    >
                        <Form
                            {...storeContact.form()}
                            resetOnSuccess={['name', 'email', 'message']}
                            className="space-y-4 sm:space-y-5"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="contact-name">
                                            Nom
                                        </Label>
                                        <Input
                                            id="contact-name"
                                            name="name"
                                            type="text"
                                            autoComplete="name"
                                            required
                                            placeholder="Votre nom"
                                        />
                                        <InputError message={errors.name} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="contact-email">
                                            E-mail
                                        </Label>
                                        <Input
                                            id="contact-email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            required
                                            placeholder="vous@exemple.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="contact-message">
                                            Message
                                        </Label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            required
                                            rows={5}
                                            maxLength={2000}
                                            placeholder="Décrivez votre projet ou votre demande…"
                                            className={fieldClassName}
                                        />
                                        <InputError message={errors.message} />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-blue-600 hover:bg-blue-700 sm:w-auto"
                                    >
                                        {processing ? (
                                            <LoaderCircle className="size-4 animate-spin" />
                                        ) : (
                                            <Send className="size-4" />
                                        )}
                                        Envoyer le message
                                    </Button>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </div>
        </section>
    );
}
