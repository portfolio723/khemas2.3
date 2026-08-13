import { useEffect, useMemo, useState } from "react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { products } from "@/data/products";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type Values = {
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  application: string;
  quantity: string;
  consent: boolean;
};

const empty: Values = {
  name: "",
  company: "",
  phone: "",
  email: "",
  product: "",
  application: "",
  quantity: "",
  consent: false,
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^(\+91[-\s]?)?[6-9]\d{9}$/;

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.company.trim()) e.company = "Please enter your company name.";
  if (!phoneRe.test(v.phone.replace(/\s/g, "")))
    e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!emailRe.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.product) e.product = "Please select the product required.";
  if (!v.application.trim()) e.application = "Please add your flow range or application.";
  if (!v.quantity.trim()) e.quantity = "Please enter the quantity required.";
  if (!v.consent) e.consent = "Please confirm you agree to be contacted.";
  return e;
}

function Field({
  id,
  label,
  error,
  touched,
  value,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  touched?: boolean | undefined;
  value?: string | undefined;
  children: React.ReactNode;
  className?: string | undefined;
}) {
  const showError = touched && error;
  const showOk = touched && !error && !!value;
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className="text-[13px] font-medium text-muted-foreground">
        {label}
      </Label>
      {children}
      {showError ? (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-destructive">
          {error}
        </p>
      ) : showOk ? (
        <p className="flex items-center gap-1 text-[13px] text-success">
          <Check className="size-3.5" aria-hidden="true" /> Looks good
        </p>
      ) : null}
    </div>
  );
}

export function QuoteForm({
  selectedProduct,
  source,
  layout = "grid",
  onSuccess,
}: {
  selectedProduct?: string | undefined;
  source: string;
  layout?: "grid" | "stack" | undefined;
  onSuccess?: (() => void) | undefined;
}) {
  const [values, setValues] = useState<Values>({ ...empty, product: selectedProduct ?? "" });
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (selectedProduct) setValues((v) => ({ ...v, product: selectedProduct }));
  }, [selectedProduct]);

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const set = (key: keyof Values, value: string | boolean) => {
    if (!started) {
      setStarted(true);
      track("form_start", { source });
    }
    setValues((v) => ({ ...v, [key]: value }));
  };
  const blur = (key: keyof Values) => setTouched((t) => ({ ...t, [key]: true }));

  const inputProps = (key: keyof Values) => ({
    id: key,
    value: values[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(key, e.target.value),
    onBlur: () => blur(key),
    "aria-invalid": touched[key] && !!errors[key],
    "aria-describedby": touched[key] && errors[key] ? `${key}-error` : undefined,
    className: "h-11 rounded-lg bg-card",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(
      (Object.keys(values) as (keyof Values)[]).reduce(
        (acc, k) => ({ ...acc, [k]: true }),
        {} as Partial<Record<keyof Values, boolean>>,
      ),
    );
    if (!isValid || submitting) {
      track("form_error", { source });
      return;
    }
    setSubmitting(true);
    track("form_submit", { source, product_name: values.product });
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setDone(true);
    track("form_success", { source, product_name: values.product });
    onSuccess?.();
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <h3 className="text-xl">Enquiry Received</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thank you. Our team will review your requirements and get back to you.
        </p>
        <Button
          variant="outline"
          className="h-11"
          onClick={() => {
            setValues({ ...empty, product: selectedProduct ?? "" });
            setTouched({});
            setDone(false);
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  const grid = layout === "grid" ? "sm:grid-cols-2" : "";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className={cn("grid grid-cols-1 gap-5", grid)}>
        <Field
          id="name"
          label="Name"
          error={errors.name}
          touched={touched.name}
          value={values.name}
        >
          <Input {...inputProps("name")} autoComplete="name" placeholder="Your full name" />
        </Field>
        <Field
          id="company"
          label="Company Name"
          error={errors.company}
          touched={touched.company}
          value={values.company}
        >
          <Input {...inputProps("company")} autoComplete="organization" placeholder="Company" />
        </Field>
        <Field
          id="phone"
          label="Phone Number"
          error={errors.phone}
          touched={touched.phone}
          value={values.phone}
        >
          <Input
            {...inputProps("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
          />
        </Field>
        <Field
          id="email"
          label="Email"
          error={errors.email}
          touched={touched.email}
          value={values.email}
        >
          <Input
            {...inputProps("email")}
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
          />
        </Field>
        <Field
          id="product"
          label="Product Required"
          error={errors.product}
          touched={touched.product}
          value={values.product}
        >
          <Select
            value={values.product}
            onValueChange={(val) => {
              set("product", val);
              blur("product");
            }}
          >
            <SelectTrigger id="product" className="h-11 rounded-lg bg-card">
              <SelectValue placeholder="Select a rotameter" />
            </SelectTrigger>
            <SelectContent>
              {products.map((p) => (
                <SelectItem key={p.id} value={p.name}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field
          id="quantity"
          label="Quantity Required"
          error={errors.quantity}
          touched={touched.quantity}
          value={values.quantity}
        >
          <Input {...inputProps("quantity")} inputMode="numeric" placeholder="e.g. 5 nos." />
        </Field>
        <Field
          id="application"
          label="Flow Range / Application"
          error={errors.application}
          touched={touched.application}
          value={values.application}
          className={layout === "grid" ? "sm:col-span-2" : undefined}
        >
          <Input {...inputProps("application")} placeholder="e.g. 0–10 m³/h water, 4 Bar, 60°C" />
        </Field>
      </div>

      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="consent"
            checked={values.consent}
            onCheckedChange={(c) => {
              set("consent", c === true);
              blur("consent");
            }}
            className="mt-0.5"
            aria-describedby={touched.consent && errors.consent ? "consent-error" : undefined}
          />
          <Label htmlFor="consent" className="text-sm leading-relaxed font-normal">
            I agree to be contacted about my enquiry.
          </Label>
        </div>
        {touched.consent && errors.consent ? (
          <p id="consent-error" role="alert" className="text-[13px] text-destructive">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={submitting} className="h-12 w-full rounded-lg text-[15px]">
        {submitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden="true" /> Submitting…
          </>
        ) : (
          "Get Quote"
        )}
      </Button>
      <p className="text-[13px] text-muted-foreground">
        Required: product selection, contact details, valid phone and email, and consent.
      </p>
    </form>
  );
}
