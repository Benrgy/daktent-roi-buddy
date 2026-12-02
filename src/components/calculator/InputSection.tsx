import { useId } from "react";
import { CalculatorInputs } from "@/lib/calculator";
import { Info, Calendar, ChevronDown } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { motion } from "framer-motion";

interface InputSectionProps {
  inputs: CalculatorInputs;
  onChange: (updates: Partial<CalculatorInputs>) => void;
  editedFields?: string[];
}

function SliderInput({ label, value, min, max, step = 1, unit, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const percentage = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
        <motion.span
          key={value}
          initial={{ scale: 1.2, color: "hsl(155 45% 28%)" }}
          animate={{ scale: 1 }}
          className="text-sm font-bold text-primary"
        >
          {value} {unit}
        </motion.span>
      </div>
      <div className="relative">
        <input
          id={id} type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="slider-track w-full"
        />
        <div
          className="absolute top-0 left-0 h-2 rounded-full bg-primary/25 pointer-events-none"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
}

function EuroInput({ label, value, onChange, tooltip, example = true }: {
  label: string; value: number; onChange: (v: number) => void; tooltip?: string; example?: boolean;
}) {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
        {example && <span className="text-xs text-muted-foreground">voorbeeldwaarde</span>}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger aria-label={label}><Info className="w-3.5 h-3.5 text-muted-foreground" /></TooltipTrigger>
            <TooltipContent><p className="max-w-[200px] text-xs">{tooltip}</p></TooltipContent>
          </Tooltip>
        )}
      </div>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-medium">€</span>
        <input
          id={id} type="number" value={value} min={0}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        />
      </div>
    </div>
  );
}

function PresetRow({ presets, onSelect }: { presets: { label: string; value: number }[]; onSelect: (v: number) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-1">
      {presets.map((p) => (
        <button key={p.label} onClick={() => onSelect(p.value)} className="preset-btn text-xs">
          {p.label}
        </button>
      ))}
    </div>
  );
}

interface SectionCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  index: number;
  accentColor?: string;
}

function SectionCard({ icon, title, children, index, accentColor }: SectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="card-elevated p-5 space-y-4 relative overflow-hidden"
    >
      {/* Subtle accent strip on the left */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${accentColor || "bg-primary/40"} rounded-r-full`} />
      <h3 className="section-header pl-2">
        <span className="p-1.5 rounded-lg bg-primary/10">{icon}</span>
        {title}
      </h3>
      <div className="space-y-4 pl-2">
        {children}
      </div>
    </motion.div>
  );
}

function MoreBlock({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <details className="group card-elevated overflow-hidden">
      <summary className="flex items-center justify-between gap-3 cursor-pointer list-none px-5 py-4 min-h-[56px] [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col">
          <span className="font-semibold text-foreground">{title}</span>
          <span className="text-xs text-muted-foreground">{hint}</span>
        </span>
        <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-180 flex-none" aria-hidden="true" />
      </summary>
      <div className="space-y-4 px-5 pb-5 pt-1 border-t border-border">
        {children}
      </div>
    </details>
  );
}

export function InputSection({ inputs, onChange, editedFields = [] }: InputSectionProps) {
  return (
    <div className="space-y-4">
      <SectionCard icon={<Calendar className="w-4 h-4 text-primary" />} title="Jouw situatie" index={0}>
        <p className="text-sm text-muted-foreground -mt-2">Vooraf ingevuld met voorbeeldwaarden. Pas ze aan voor jouw uitkomst.</p>
        <SliderInput
          label="Hoeveel nachten per jaar ga je kamperen/reizen?"
          value={inputs.nightsPerYear} min={5} max={60} unit="nachten"
          onChange={(v) => onChange({ nightsPerYear: v })}
        />
        <div>
          <EuroInput label="Daktent aankoopprijs:" value={inputs.tentPrice} example={!editedFields.includes("tentPrice")}  onChange={(v) => onChange({ tentPrice: v })} />
          <PresetRow
            presets={[
              { label: "Budget €1.200", value: 1200 },
              { label: "Mid €2.000", value: 2000 },
              { label: "Premium €3.500", value: 3500 },
            ]}
            onSelect={(v) => onChange({ tentPrice: v })}
          />
          <button
            onClick={() => onChange({ tentPrice: 1800 })}
            className="preset-btn-highlight mt-2 flex items-center gap-1.5"
          >
            ⭐ Peter Penthouse €1.800
            <span className="text-[10px] bg-primary-foreground/20 px-1.5 py-0.5 rounded-full">Uitgelicht</span>
          </button>
        </div>
        <div>
          <EuroInput label="Gemiddelde hotel/Airbnb prijs per nacht:" value={inputs.hotelPricePerNight} example={!editedFields.includes("hotelPricePerNight")}  onChange={(v) => onChange({ hotelPricePerNight: v })} />
          <PresetRow
            presets={[
              { label: "Budget €60", value: 60 },
              { label: "Mid €100", value: 100 },
              { label: "Premium €150", value: 150 },
            ]}
            onSelect={(v) => onChange({ hotelPricePerNight: v })}
          />
        </div>
      </SectionCard>

      <MoreBlock title="Meer instellingen" hint="Looptijd, personen, camping, eten, dakdragers">
        <SliderInput
          label="Over hoeveel jaar wil je dit berekenen?"
          value={inputs.years} min={1} max={10} unit="jaar"
          onChange={(v) => onChange({ years: v })}
        />
        <div className="space-y-1.5">
          <label htmlFor="calc-persons" className="text-sm font-medium text-foreground">Gemiddeld aantal personen per trip?</label>
          <select
            id="calc-persons" value={inputs.persons}
            onChange={(e) => onChange({ persons: Number(e.target.value) })}
            className="w-full px-3 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}{n === 5 ? "+" : ""} {n === 1 ? "persoon" : "personen"}</option>
            ))}
          </select>
        </div>
        <EuroInput label="Dakdrager kosten:" value={inputs.roofRackPrice} example={!editedFields.includes("roofRackPrice")}  onChange={(v) => onChange({ roofRackPrice: v })}
          tooltip="Alleen als je nog geen dakdrager hebt" />
        <EuroInput label="Jaarlijks onderhoud:" value={inputs.maintenancePerYear} example={!editedFields.includes("maintenancePerYear")}  onChange={(v) => onChange({ maintenancePerYear: v })}
          tooltip="Waterproofing, reparaties, etc." />
        <div className="space-y-1.5">
          <label htmlFor="calc-storage" className="text-sm font-medium text-foreground">Opslag kosten?</label>
          {!editedFields.includes("storageMonthly") && <span className="text-xs text-muted-foreground">voorbeeldwaarde</span>}
          <select
            id="calc-storage" value={inputs.storageMonthly}
            onChange={(e) => onChange({ storageMonthly: Number(e.target.value) })}
            className="w-full px-3 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            <option value={0}>Geen €0</option>
            <option value={30}>Garage huur €30/maand</option>
            <option value={50}>Opslag €50/maand</option>
          </select>
        </div>
        <EuroInput label="Campsite prijs per nacht:" value={inputs.campsitePricePerNight} example={!editedFields.includes("campsitePricePerNight")}  onChange={(v) => onChange({ campsitePricePerNight: v })}
          tooltip="Gemiddelde kosten per nacht op een camping met daktent" />
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              id="calc-camper-rental" type="checkbox" checked={inputs.useCamperRental}
              onChange={(e) => onChange({ useCamperRental: e.target.checked })}
              className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
            />
            <label htmlFor="calc-camper-rental" className="text-sm font-medium text-foreground">Verhuur je soms campers?</label>
          </div>
          {inputs.useCamperRental && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
              <EuroInput label="Huurprijs per dag:" value={inputs.camperRentalPerDay} example={!editedFields.includes("camperRentalPerDay")}  onChange={(v) => onChange({ camperRentalPerDay: v })} />
            </motion.div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <EuroInput label="Eten hotel/dag:" value={inputs.hotelFoodPerDay} example={!editedFields.includes("hotelFoodPerDay")}  onChange={(v) => onChange({ hotelFoodPerDay: v })} />
          <EuroInput label="Eten daktent/dag:" value={inputs.tentFoodPerDay} example={!editedFields.includes("tentFoodPerDay")}  onChange={(v) => onChange({ tentFoodPerDay: v })} />
        </div>
        <EuroInput label="Extra brandstof per nacht:" value={inputs.extraFuelPerNight} example={!editedFields.includes("extraFuelPerNight")}  onChange={(v) => onChange({ extraFuelPerNight: v })}
          tooltip="Gemiddeld 10-15% extra brandstofverbruik door daktent" />
        <EuroInput label="Parkeergeld hotels/dag:" value={inputs.hotelParkingPerDay} example={!editedFields.includes("hotelParkingPerDay")}  onChange={(v) => onChange({ hotelParkingPerDay: v })} />
        <EuroInput label="Toeristenbelasting/nacht:" value={inputs.touristTaxPerNight} example={!editedFields.includes("touristTaxPerNight")}  onChange={(v) => onChange({ touristTaxPerNight: v })} />
      </MoreBlock>

      <MoreBlock title="Camper en caravan" hint="Alleen voor de tabbladen camper en caravan">
        <h4 className="text-sm font-semibold text-foreground pt-2">Camper huren</h4>
        <p className="text-xs text-muted-foreground -mt-2">Gebruikt in de vergelijking "Daktent vs Camper Huur"</p>
        <EuroInput label="Camper huurprijs per dag:" value={inputs.camperHuurPerDay} example={!editedFields.includes("camperHuurPerDay")}  onChange={(v) => onChange({ camperHuurPerDay: v })} />
        <EuroInput label="Verzekering per dag:" value={inputs.camperInsurancePerDay} example={!editedFields.includes("camperInsurancePerDay")}  onChange={(v) => onChange({ camperInsurancePerDay: v })} />
        <EuroInput label="Brandstof camper per dag:" value={inputs.camperFuelPerDay} example={!editedFields.includes("camperFuelPerDay")}  onChange={(v) => onChange({ camperFuelPerDay: v })} />
        <EuroInput label="Eten per dag (camper):" value={inputs.camperFoodPerDay} example={!editedFields.includes("camperFoodPerDay")}  onChange={(v) => onChange({ camperFoodPerDay: v })} />
        <h4 className="text-sm font-semibold text-foreground pt-2">Caravan kopen</h4>
        <p className="text-xs text-muted-foreground -mt-2">Gebruikt in de vergelijking "Daktent vs Caravan Kopen"</p>
        <EuroInput label="Aanschafprijs caravan:" value={inputs.caravanPrice} example={!editedFields.includes("caravanPrice")}  onChange={(v) => onChange({ caravanPrice: v })} />
        <div className="grid grid-cols-2 gap-3">
          <EuroInput label="Onderhoud/jaar:" value={inputs.caravanMaintenancePerYear} example={!editedFields.includes("caravanMaintenancePerYear")}  onChange={(v) => onChange({ caravanMaintenancePerYear: v })} />
          <EuroInput label="Verzekering/jaar:" value={inputs.caravanInsurancePerYear} example={!editedFields.includes("caravanInsurancePerYear")}  onChange={(v) => onChange({ caravanInsurancePerYear: v })} />
        </div>
        <EuroInput label="Stalling per maand:" value={inputs.caravanStoragePerMonth} example={!editedFields.includes("caravanStoragePerMonth")}  onChange={(v) => onChange({ caravanStoragePerMonth: v })} />
        <EuroInput label="Campsite per nacht:" value={inputs.caravanCampsitePerNight} example={!editedFields.includes("caravanCampsitePerNight")}  onChange={(v) => onChange({ caravanCampsitePerNight: v })} />
        <div className="grid grid-cols-2 gap-3">
          <EuroInput label="Eten/dag:" value={inputs.caravanFoodPerDay} example={!editedFields.includes("caravanFoodPerDay")}  onChange={(v) => onChange({ caravanFoodPerDay: v })} />
          <EuroInput label="Brandstof/nacht:" value={inputs.caravanFuelPerNight} example={!editedFields.includes("caravanFuelPerNight")}  onChange={(v) => onChange({ caravanFuelPerNight: v })} />
        </div>
      </MoreBlock>
    </div>
  );
}
