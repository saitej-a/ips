import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/hooks/usePageMeta';
import { getMailtoHref, getTelHref, getWhatsAppHref } from '@/lib/contact';
import {
  callbackSchema,
  type CallbackFormValues,
  PROPERTY_TYPES,
  REQUIREMENT_OPTIONS,
} from '@/schemas/callbackSchema';

export function ContactPage() {
  usePageMeta({
    title: 'Contact Integrated Power Systems Mancherial | +91-9652742757',
    description:
      'Visit Integrated Power Systems at H.No: 6-76, Opp: Kotak Mahindra Bank, Market Rd, Mancherial, Telangana 504208 or call +91-9652742757 for power backup support.',
  });

  const [submittedData, setSubmittedData] = useState<CallbackFormValues | null>(
    null
  );
  const [showMap, setShowMap] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      city: '',
      propertyType: 'Home',
      requirement: 'Online UPS',
    },
  });

  const onSubmit = (values: CallbackFormValues) => {
    setSubmittedData(values);
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    reset({
      name: '',
      phone: '',
      city: '',
      propertyType: 'Home',
      requirement: 'Online UPS',
    });
  };

  const submittedWhatsAppMsg = submittedData
    ? [
        `Hello ${COMPANY.contactPerson} / Integrated Power Systems,`,
        'I submitted a callback request on upsbatterymart.com:',
        `- Name: ${submittedData.name}`,
        `- Phone: ${submittedData.phone}`,
        submittedData.city ? `- City / Area: ${submittedData.city}` : null,
        `- Property Type: ${submittedData.propertyType}`,
        `- Requirement: ${submittedData.requirement}`,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border-subtle bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
            MANCHERIAL &amp; HYDERABAD SUPPORT
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-[2.125rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink-primary md:text-[2.75rem]">
            Talk Directly With Our Power Backup Experts
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary md:text-lg">
            Call us for an immediate recommendation, book a free site load check, or visit our showroom in Mancherial.
          </p>
        </div>
      </section>

      {/* Two-Column Contact Layout */}
      <section className="border-b border-border-subtle bg-muted-surface py-12 md:py-16">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-12">
          {/* Left Column (5 cols): Direct Channels & Locations */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Call Card */}
            <Card className="p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[#000000] bg-accent text-on-accent">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                    Call / Direct Line ({COMPANY.contactPerson})
                  </p>
                  <a
                    href={getTelHref()}
                    className="block font-mono text-lg font-bold text-ink-primary hover:underline whitespace-nowrap tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                  <p className="text-xs text-ink-secondary">
                    Direct phone guidance for sizing, availability, and site visits.
                  </p>
                </div>
              </div>
            </Card>

            {/* WhatsApp Card */}
            <Card className="p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-border-strong bg-[#2B2D42] text-white">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-2">
                  <div>
                    <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                      WhatsApp Direct
                    </p>
                    <p className="text-sm font-semibold text-ink-primary">
                      Share your appliance list or site photos
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={getWhatsAppHref(
                        'Hello Laxman.V, I would like help with a UPS, stabilizer, inverter, or battery.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </Card>

            {/* Email Card */}
            <Card className="p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-border-subtle bg-muted-surface text-ink-primary">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                    Email
                  </p>
                  <a
                    href={getMailtoHref()}
                    className="block break-all font-mono text-sm font-semibold text-ink-primary hover:underline"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>
            </Card>

            {/* Locations & Facebook */}
            <Card className="p-5 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink-primary" aria-hidden="true" />
                <div className="space-y-1 break-words">
                  <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                    Mancherial Showroom &amp; Office
                  </p>
                  <p className="text-sm leading-relaxed text-ink-primary">
                    {COMPANY.mancherialAddress}
                  </p>
                  <a
                    href={COMPANY.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-ink-secondary underline-offset-4 hover:text-ink-primary hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4 flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
                <div className="space-y-1 break-words">
                  <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                    Hyderabad Service Point
                  </p>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {COMPANY.hyderabadAddress}
                  </p>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-4">
                <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                  Facebook Page
                </p>
                <a
                  href={COMPANY.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-semibold text-ink-primary hover:underline"
                >
                  {COMPANY.facebookLabel}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </Card>
          </div>

          {/* Right Column (7 cols): Pure Frontend Callback Validation Form */}
          <div className="min-w-0 lg:col-span-7">
            <Card className="p-6 md:p-8">
              {submittedData ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-status-success/40 bg-status-success/10 text-status-success">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold text-status-success uppercase">
                        Callback Summary Ready
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary">
                        Thank you, {submittedData.name}! Your request is ready.
                      </h2>
                      <p className="mt-1 text-sm text-ink-secondary">
                        Tap below to connect immediately with {COMPANY.contactPerson} on Call or WhatsApp.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-3 rounded-[6px] border border-border-subtle bg-muted-surface p-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[11px] font-semibold text-ink-muted uppercase">
                        Phone Number
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-ink-primary">
                        {submittedData.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold text-ink-muted uppercase">
                        City / Area
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-ink-primary">
                        {submittedData.city || 'Not specified'}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold text-ink-muted uppercase">
                        Property Type
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-ink-primary">
                        {submittedData.propertyType}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] font-semibold text-ink-muted uppercase">
                        Product / Service Needed
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-ink-primary">
                        {submittedData.requirement}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild variant="primary" size="lg" className="w-full sm:flex-1">
                      <a href={getTelHref()}>
                        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          Call{' '}
                          <span className="font-mono tabular-nums whitespace-nowrap">
                            {COMPANY.phoneDisplay}
                          </span>{' '}
                          Now
                        </span>
                      </a>
                    </Button>

                    <Button asChild variant="secondary" size="lg" className="w-full sm:flex-1">
                      <a
                        href={getWhatsAppHref(submittedWhatsAppMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        Send Details on WhatsApp
                      </a>
                    </Button>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-secondary hover:text-ink-primary hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <>
                  <CardHeader className="p-0 pb-6">
                    <p className="font-mono text-xs font-medium tracking-[0.08em] text-ink-muted uppercase">
                      QUICK CALLBACK &amp; LOAD CHECK
                    </p>
                    <CardTitle className="text-2xl">
                      Request a Free Load Calculation or Callback
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-0">
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Name */}
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-name">
                            Your Name <span aria-hidden="true">*</span>
                          </Label>
                          <Input
                            id="contact-name"
                            placeholder="e.g., Ramesh Kumar"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                              errors.name ? 'contact-name-error' : undefined
                            }
                            {...register('name')}
                          />
                          {errors.name && (
                            <p
                              id="contact-name-error"
                              role="alert"
                              className="text-xs font-medium text-red-600 dark:text-red-400"
                            >
                              {errors.name.message}
                            </p>
                          )}
                        </div>

                        {/* Phone */}
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-phone">
                            Phone Number <span aria-hidden="true">*</span>
                          </Label>
                          <Input
                            id="contact-phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="e.g., 9876543210"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? 'contact-phone-error' : undefined
                            }
                            {...register('phone')}
                          />
                          {errors.phone && (
                            <p
                              id="contact-phone-error"
                              role="alert"
                              className="text-xs font-medium text-red-600 dark:text-red-400"
                            >
                              {errors.phone.message}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* City / Area */}
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-city">City / Area (Optional)</Label>
                        <Input
                          id="contact-city"
                          placeholder="e.g., Mancherial, Armoor, Karimnagar, Hyderabad"
                          {...register('city')}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Property Type */}
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-property">Property Type</Label>
                          <Controller
                            control={control}
                            name="propertyType"
                            render={({ field }) => (
                              <Select
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <SelectTrigger id="contact-property">
                                  <SelectValue placeholder="Select property type" />
                                </SelectTrigger>
                                <SelectContent>
                                  {PROPERTY_TYPES.map((option) => (
                                    <SelectItem key={option} value={option}>
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </div>

                        {/* Requirement */}
                        <div className="space-y-1.5">
                          <Label htmlFor="contact-requirement">
                            Product / Service Needed
                          </Label>
                          <Controller
                            control={control}
                            name="requirement"
                            render={({ field }) => (
                              <Select
                                value={field.value}
                                onValueChange={field.onChange}
                              >
                                <SelectTrigger id="contact-requirement">
                                  <SelectValue placeholder="Select requirement" />
                                </SelectTrigger>
                                <SelectContent>
                                  {REQUIREMENT_OPTIONS.map((option) => (
                                    <SelectItem key={option} value={option}>
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            )}
                          />
                        </div>
                      </div>

                      <div className="space-y-3 pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          className="w-full"
                        >
                          Request Callback
                        </Button>

                        <p className="text-center text-xs text-ink-secondary">
                          Prefer speaking right away?{' '}
                          <a
                            href={getTelHref()}
                            className="font-mono font-semibold text-ink-primary underline-offset-4 hover:underline whitespace-nowrap"
                          >
                            Or Call {COMPANY.phoneDisplay} Now
                          </a>
                        </p>
                      </div>
                    </form>
                  </CardContent>
                </>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Location Map Section (Static Card by Default + Interactive Map Toggle) */}
      <section className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-6">
          <div className="rounded-[8px] border border-border-subtle bg-surface p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-border-subtle bg-muted-surface px-2.5 py-1 font-mono text-xs font-semibold text-ink-secondary uppercase">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {COMPANY.mancherialLandmark}
                </span>
                <h2 className="font-display text-xl font-bold text-ink-primary md:text-2xl">
                  Visit Our Mancherial Showroom &amp; Office
                </h2>
                <p className="text-sm text-ink-secondary">
                  {COMPANY.mancherialAddress}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setShowMap((prev) => !prev);
                    setMapLoaded(false);
                  }}
                >
                  {showMap ? 'Hide Map' : 'Load Interactive Map'}
                </Button>

                <Button asChild variant="outline">
                  <a
                    href={COMPANY.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            {showMap && (
              <div className="relative mt-6 h-[320px] w-full overflow-hidden rounded-[6px] border border-border-subtle bg-muted-surface md:h-[380px]">
                {!mapLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center animate-pulse bg-muted-surface font-mono text-xs text-ink-muted"
                  >
                    Loading Mancherial showroom map...
                  </div>
                )}
                <iframe
                  title="Integrated Power Systems Mancherial Showroom Location"
                  src={COMPANY.googleMapsEmbedUrl}
                  loading="lazy"
                  onLoad={() => setMapLoaded(true)}
                  className="relative z-10 h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
